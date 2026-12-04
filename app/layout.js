import "./globals.css";
import Link from "next/link";
import { SITE, CATEGORIES } from "@/lib/posts";
import HeaderMenu from "./HeaderMenu";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: ["/og-image.png"],
  },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

const themeScript = `(function(){try{var t=localStorage.getItem("laublog-theme");if(t){document.documentElement.dataset.theme=t;}else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.dataset.theme="dark";}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand" aria-label="Lẩu Blog — trang chủ">
              <img src="/logo.png" alt="" width="40" height="40" />
              <span className="brand-text">
                <span className="brand-name">Lẩu Blog</span>
                <span className="brand-tag">{SITE.tagline}</span>
              </span>
            </Link>
            <HeaderMenu categories={CATEGORIES} />
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div className="footer-brand">
              <Link href="/" className="brand" aria-label="Lẩu Blog — trang chủ">
                <img src="/logo.png" alt="" width="40" height="40" />
                <span className="brand-text">
                  <span className="brand-name">Lẩu Blog</span>
                  <span className="brand-tag">{SITE.tagline}</span>
                </span>
              </Link>
              <p className="footer-desc">
                Blog tổng hợp về game, tool, lập trình và những thứ mình làm.
              </p>
            </div>
            <nav className="footer-col" aria-label="Thực đơn chuyên mục">
              <h3>Thực đơn</h3>
              <ul>
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/chuyen-muc/${c.slug}`}>{c.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="footer-col" aria-label="Liên kết">
              <h3>Liên kết</h3>
              <ul>
                <li>
                  <Link href="/">Trang chủ</Link>
                </li>
                <li>
                  <a href="/rss.xml">RSS</a>
                </li>
                <li>
                  <a href="/sitemap.xml">Sitemap</a>
                </li>
                <li>
                  <a href="/admin/">Viết bài (Admin)</a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="wrap footer-bottom">
            <span>
              © {new Date().getFullYear()} Lẩu Blog · {SITE.author}
            </span>
            <span>{SITE.tagline} 🍲</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
