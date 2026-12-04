import "./globals.css";
import Link from "next/link";
import { SITE, CATEGORIES } from "@/lib/posts";
import ThemeToggle from "./ThemeToggle";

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
            <div className="header-actions">
              <nav className="main-nav" aria-label="Chuyên mục">
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} href={`/chuyen-muc/${c.slug}`}>
                    {c.name}
                  </Link>
                ))}
              </nav>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>
              <strong>Lẩu Blog</strong> — {SITE.description}
            </p>
            <p className="footer-meta">
              © {new Date().getFullYear()} {SITE.author} ·{" "}
              <a href="/rss.xml">RSS</a> · <a href="/admin/">Viết bài (Admin)</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
