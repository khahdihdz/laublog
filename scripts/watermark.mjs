// Đóng watermark THẲNG VÀO FILE ẢNH (không còn lớp phủ CSS): họa tiết
// logo blog + "laublog.vercel.app" lặp chéo -30deg phủ kín toàn bộ ảnh,
// chữ trắng mờ kèm bóng tối nhẹ — cùng kiểu với lớp phủ render trước đây
// nhưng nay là một phần của chính file ảnh, ai tải ảnh về cũng thấy dấu.
//
// Chạy tự động qua "prebuild" trong package.json nên mỗi lần Vercel
// build đều rà lại: ảnh sạch mới tải lên (qua Decap) được đóng dấu lúc
// deploy, ảnh đã đóng dấu và commit sẵn thì bỏ qua nhờ manifest.
//
// Idempotency — scripts/watermark-manifest.json ghi cho mỗi ảnh:
//   { pristine: sha256 bản gốc sạch, watermarked: sha256 bản đã đóng }
//   - hash(file) == watermarked → bỏ qua (đã là bản đóng dấu).
//   - hash(file) == pristine    → đóng lại TỪ bản gốc sạch (backup).
//   - khác cả hai (ảnh mới/thay) → coi file hiện tại là gốc mới: lưu
//     backup gốc rồi mới đóng dấu.
// Bản gốc sạch lưu NGOÀI repo ở ~/workspace/laublog-originals/<đường
// dẫn tương đối> để repo chỉ chứa bản đã đóng dấu; nơi nào không ghi
// được đường đó (ví dụ máy build Vercel) thì lùi về thư mục tạm — ở đó
// file commit sẵn luôn khớp "watermarked" nên backup không cần tới,
// còn ảnh mới thì đóng thẳng từ chính file sạch vừa commit.
//
// Script KHÔNG BAO GIỜ làm hỏng build: mọi lỗi (kể cả thiếu sharp)
// chỉ in cảnh báo rồi thoát 0.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMAGES_DIR = path.join(ROOT, "public", "images");
const LOGO_PATH = path.join(ROOT, "public", "logo.png");
const MANIFEST_PATH = path.join(ROOT, "scripts", "watermark-manifest.json");
const EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function backupRoot() {
  const candidates = [
    process.env.WATERMARK_BACKUP_DIR,
    path.join(os.homedir(), "workspace", "laublog-originals"),
    path.join(os.tmpdir(), "laublog-originals"),
  ].filter(Boolean);
  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // thử ứng viên tiếp theo
    }
  }
  return null;
}

function listImages(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listImages(full));
    else if (EXTENSIONS.has(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out.sort();
}

function loadManifest() {
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  } catch {
    return {};
  }
}

function saveManifest(manifest) {
  const sorted = {};
  for (const key of Object.keys(manifest).sort()) sorted[key] = manifest[key];
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(sorted, null, 2) + "\n");
}

// SVG phủ kín ảnh: <pattern> gồm logo + chữ, xoay -30deg, lặp khắp mặt
// ảnh. Ô cơ sở 280x190 ở ảnh rộng 1400px rồi co giãn theo bề rộng thật
// (kẹp 0.5–1.1) cho mật độ gần với lớp phủ CSS cũ (ô 132x92 CSS px).
// Chữ vẽ hai lớp: bản đen lệch xuống làm bóng, bản trắng ở trên; cả hai
// đều mờ để dấu hiện được trên nền sáng lẫn nền tối mà không át ảnh.
function buildOverlaySvg(width, height, logoB64) {
  const s = Math.min(1.1, Math.max(0.5, width / 1400));
  const tileW = 280 * s;
  const tileH = 190 * s;
  const fontSize = 22 * s;
  const logoH = 34 * s;
  const logoW = logoH; // logo.png vuông 512x512
  const gap = 8 * s;
  // Ước lượng bề rộng chữ DejaVu Sans đậm ~0.58em/ký tự, 18 ký tự.
  const textW = fontSize * 0.58 * 18;
  const itemW = logoW + gap + textW;
  const itemX = (tileW - itemW) / 2;
  const logoY = tileH / 2 - logoH / 2;
  const textX = itemX + logoW + gap;
  const textY = tileH / 2 + fontSize * 0.35;
  const shadowDy = 2 * s;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
      `<defs><pattern id="wm" width="${tileW.toFixed(1)}" height="${tileH.toFixed(
        1
      )}" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">` +
      `<text x="${textX.toFixed(1)}" y="${(textY + shadowDy).toFixed(
        1
      )}" font-family="sans-serif" font-size="${fontSize.toFixed(
        1
      )}" font-weight="600" letter-spacing="0.5" fill="#000000" fill-opacity="0.20">laublog.vercel.app</text>` +
      `<image x="${itemX.toFixed(1)}" y="${logoY.toFixed(
        1
      )}" width="${logoW.toFixed(1)}" height="${logoH.toFixed(
        1
      )}" opacity="0.30" href="data:image/png;base64,${logoB64}"/>` +
      `<text x="${textX.toFixed(1)}" y="${textY.toFixed(
        1
      )}" font-family="sans-serif" font-size="${fontSize.toFixed(
        1
      )}" font-weight="600" letter-spacing="0.5" fill="#ffffff" fill-opacity="0.32">laublog.vercel.app</text>` +
      `</pattern></defs>` +
      `<rect width="${width}" height="${height}" fill="url(#wm)"/>` +
      `</svg>`
  );
}

async function burn(sharp, pristineBuf, logoB64) {
  const meta = await sharp(pristineBuf).metadata();
  const rotated = (meta.orientation || 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;
  const svg = buildOverlaySvg(width, height, logoB64);
  let pipe = sharp(pristineBuf).rotate().composite([{ input: svg }]);
  if (meta.format === "jpeg") pipe = pipe.jpeg({ quality: 88 });
  else if (meta.format === "webp") pipe = pipe.webp({ quality: 88 });
  else if (meta.format === "png") pipe = pipe.png();
  return pipe.toBuffer();
}

async function main() {
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch (err) {
    console.warn(`[watermark] Bỏ qua: không nạp được sharp (${err.message})`);
    return;
  }

  const backups = backupRoot();
  const logoB64 = fs.readFileSync(LOGO_PATH).toString("base64");
  const manifest = loadManifest();
  let changed = 0;
  let burned = 0;
  let skipped = 0;

  for (const file of listImages(IMAGES_DIR)) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    try {
      const current = fs.readFileSync(file);
      const curHash = sha256(current);
      const entry = manifest[rel];

      if (entry && curHash === entry.watermarked) {
        skipped++;
        continue; // đã là bản đóng dấu
      }

      let pristineBuf;
      if (entry && curHash === entry.pristine) {
        // File đang là bản sạch: đóng lại từ backup cho chắc (backup và
        // file giống hệt nhau theo hash; thiếu backup thì dùng file).
        const backupFile = backups ? path.join(backups, rel) : null;
        pristineBuf =
          backupFile && fs.existsSync(backupFile)
            ? fs.readFileSync(backupFile)
            : current;
      } else {
        // Ảnh mới hoặc vừa bị thay: file hiện tại là gốc sạch mới.
        pristineBuf = current;
        if (backups) {
          const backupFile = path.join(backups, rel);
          fs.mkdirSync(path.dirname(backupFile), { recursive: true });
          fs.writeFileSync(backupFile, current);
        }
        manifest[rel] = { pristine: curHash, watermarked: null };
      }

      const out = await burn(sharp, pristineBuf, logoB64);
      const tmp = `${file}.wm-tmp`;
      fs.writeFileSync(tmp, out);
      fs.renameSync(tmp, file);
      manifest[rel].watermarked = sha256(out);
      changed++;
      burned++;
      console.log(
        `[watermark] Đã đóng dấu ${rel} (${current.length} → ${out.length} bytes)`
      );
    } catch (err) {
      console.warn(`[watermark] Bỏ qua ${rel}: ${err.message}`);
    }
  }

  if (changed > 0) saveManifest(manifest);
  console.log(
    `[watermark] Xong: đóng dấu ${burned}, bỏ qua (đã đóng) ${skipped}.`
  );
}

main().catch((err) => {
  // Không bao giờ để lỗi watermark làm hỏng build.
  console.warn(`[watermark] Bỏ qua toàn bộ: ${err.message}`);
  process.exit(0);
});
