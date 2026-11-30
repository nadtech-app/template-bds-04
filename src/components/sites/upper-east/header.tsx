"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type HeaderProps = {
  title: string;
  logo: string;
  darkLogo: string;
  homeLabel: string;
  skip: string;
  menuLabel: string;
  menuClose: string;
  menuTitle: string;
  menu: { id: string; label: string }[];
};

export function Header({
  title,
  logo,
  darkLogo,
  homeLabel,
  skip,
  menuLabel,
  menuClose,
  menuTitle,
  menu,
}: HeaderProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState("hero");

  useEffect(() => {
    const hero = document.querySelector(".upper-hero");
    const partners = document.querySelector(".upper-partners");
    const shade = () => {
      if (window.scrollY < 24) {
        setTheme("hero");
      } else if ((hero?.getBoundingClientRect().bottom ?? 0) > 36 ||
        ((partners?.getBoundingClientRect().top ?? 1) <= 36 &&
          (partners?.getBoundingClientRect().bottom ?? 0) > 36)) {
        setTheme("dark");
      } else {
        setTheme("light");
      }
    };
    shade();
    window.addEventListener("scroll", shade, { passive: true });
    window.addEventListener("resize", shade);
    return () => {
      window.removeEventListener("scroll", shade);
      window.removeEventListener("resize", shade);
    };
  }, []);

  return (
    <>
      <a className="upper-skip" href="#main">{skip}</a>
      <header className="upper-header" data-theme={theme}>
        <Link aria-label={homeLabel} className="upper-header-logo" href="/">
          <picture>
            {theme === "light" && <source media="(min-width: 768px)" srcSet={darkLogo} />}
            <img alt={title} src={logo} width={471} height={248} />
          </picture>
        </Link>
        <button
          type="button"
          className="upper-menu-toggle"
          aria-label={menuLabel}
          aria-haspopup="dialog"
          aria-controls="upper-menu"
          onClick={() => dialog.current?.showModal()}
        >
          <span />
          <span />
        </button>
      </header>
      <dialog ref={dialog} id="upper-menu" className="upper-menu" aria-label={menuTitle}>
        <button type="button" className="upper-menu-close" aria-label={menuClose} onClick={() => dialog.current?.close()}>×</button>
        <nav aria-label={menuTitle}>
          <ul className="grid gap-1">
            {menu.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => dialog.current?.close()}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
