"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Lang, translations } from '@/data/translations';

export default function Header() {
  const [lang, setLang] = useState<Lang>("ru");
  const [isOpen, setIsOpen] = useState(false);

 useEffect(() => {
  const timer = setTimeout(() => {
    const savedLang = localStorage.getItem("lang") as Lang | null;

    if (savedLang) {
      setLang(savedLang);
    }
  }, 0);

  return () => clearTimeout(timer);
}, []);

  const changeLang = (value: Lang) => {
    setLang(value);
    localStorage.setItem("lang", value);
  };

  const t = translations[lang];

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 py-5">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-[#460003] px-6 py-4 text-white shadow">
        <Link href="/" className="text-lg font-bold">
          {t.logo}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/">{t.home}</Link>
          <Link href="/menu">{t.menu}</Link>
          <Link href="/reservation">{t.reservation}</Link>
          <Link href="/cart">{t.cart}</Link>
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <span className="text-sm text-white/90">
            {t.phone}
          </span>

          <div className="flex items-center rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur">

            <button
              type="button"
              onClick={() => changeLang("ru")}
              className={
                lang === "ru"
                  ? "rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#460003]"
                  : "px-3 py-1 text-xs text-white/70 transition hover:text-white"
              }
            >
              RU
            </button>

            <button
              type="button"
              onClick={() => changeLang("en")}
              className={
                lang === "en"
                  ? "rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#460003]"
                  : "px-3 py-1 text-xs text-white/70 transition hover:text-white"
              }
            >
              EN
            </button>

            <button
              type="button"
              onClick={() => changeLang("uz")}
              className={
                lang === "uz"
                  ? "rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#460003]"
                  : "px-3 py-1 text-xs text-white/70 transition hover:text-white"
              }
            >
              UZ
            </button>

          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl md:hidden"
        >
          {isOpen ? "×" : "☰"}
        </button>
      </nav>

      {isOpen && (
        <div className="mx-auto mt-3 max-w-6xl rounded-3xl bg-white p-5 text-[#460003] shadow md:hidden">
          <div className="flex flex-col gap-4 font-semibold">
            <Link onClick={() => setIsOpen(false)} href="/">
              {t.home}
            </Link>

            <Link onClick={() => setIsOpen(false)} href="/menu">
              {t.menu}
            </Link>

            <Link onClick={() => setIsOpen(false)} href="/reservation">
              {t.reservation}
            </Link>

            <Link onClick={() => setIsOpen(false)} href="/cart">
              {t.cart}
            </Link>

            <div className="mt-3 flex gap-2">
              <button onClick={() => changeLang("ru")}>RU</button>
              <button onClick={() => changeLang("en")}>EN</button>
              <button onClick={() => changeLang("uz")}>UZ</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}