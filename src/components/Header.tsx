"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Lang } from "@/data/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useCartStore } from "@/store/cartStore";

export default function Header() {
  const { lang, t, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const items = useCartStore((state) => state.items);

  const itemsCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const changeLang = (value: Lang) => {
    setLang(value);
    localStorage.setItem("lang", value);
    window.dispatchEvent(new Event("languageChanged"));
  };

  const navLinks = [
    { href: "/", label: t.home },
    { href: "/menu", label: t.menu },
    { href: "/reservation", label: t.reservation },
    { href: "/cart", label: t.cart },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const linkClass = (href: string) =>
    isActive(href)
      ? "rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#460003]"
      : "rounded-full px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white";

  const langButtonClass = (value: Lang) =>
    lang === value
      ? "rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#460003]"
      : "px-3 py-1 text-xs text-white/70 transition hover:text-white";

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 py-5">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-[#460003] px-6 py-4 text-white shadow">
        <Link href="/" className="text-lg font-bold">
          {t.logo}
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${linkClass(link.href)} relative`}
            >
              {link.label}

              {link.href === "/cart" && itemsCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#460003] shadow">
                  {itemsCount}
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <span className="text-sm text-white/90">{t.phone}</span>

          <div className="flex items-center rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur">
            {(["ru", "en", "uz"] as Lang[]).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => changeLang(value)}
                className={langButtonClass(value)}
              >
                {value.toUpperCase()}
              </button>
            ))}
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
          <div className="flex flex-col gap-3 font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                onClick={() => setIsOpen(false)}
                href={link.href}
                className={
                  isActive(link.href)
                    ? "rounded-xl bg-[#460003] px-4 py-3 text-white"
                    : "rounded-xl px-4 py-3 hover:bg-[#460003]/10"
                }
              >
                <div className="flex items-center justify-between">
                  <span>{link.label}</span>

                  {link.href === "/cart" && itemsCount > 0 && (
                    <span
                      className={
                        isActive(link.href)
                          ? "rounded-full bg-white px-2 py-1 text-xs font-bold text-[#460003]"
                          : "rounded-full bg-[#460003] px-2 py-1 text-xs font-bold text-white"
                      }
                    >
                      {itemsCount}
                    </span>
                  )}
                </div>
              </Link>
            ))}

            <div className="mt-3 flex gap-2">
              {(["ru", "en", "uz"] as Lang[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => changeLang(value)}
                  className={
                    lang === value
                      ? "rounded-full bg-[#460003] px-4 py-2 text-sm text-white"
                      : "rounded-full border border-[#460003]/20 px-4 py-2 text-sm"
                  }
                >
                  {value.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}