"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function HeaderMenu({ categories }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const pathname = usePathname();

  // Đóng menu khi chuyển trang (bấm một mục trong menu cũng điều hướng đi).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Đóng khi bấm ra ngoài panel hoặc nhấn Esc.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open ]);

  return (
    <div className="header-menu" ref={rootRef}>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        title={open ? "Đóng menu" : "Menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <div className="menu-panel" role="menu">
          <Link href="/" className="menu-link" role="menuitem" onClick={() => setOpen(false)}>
            Trang chủ
          </Link>
          <div className="menu-sep" aria-hidden="true" />
          <p className="menu-heading">Thực đơn chuyên mục</p>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/chuyen-muc/${c.slug}`}
              className="menu-link"
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              {c.name}
            </Link>
          ))}
          <div className="menu-sep" aria-hidden="true" />
          <div className="menu-theme-row">
            <span id="menu-theme-label">Giao diện sáng / tối</span>
            <span aria-labelledby="menu-theme-label">
              <ThemeToggle />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
