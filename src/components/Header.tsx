"use client";

import Link from "next/link";

export default function Header() {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl">
      <div className="flex items-center justify-between px-6 py-3 rounded-full bg-[#460003] backdrop-blur-md border border-white/10">

        {/* Logo */}
        <div className="flex items-center gap-2 text-white font-semibold">
          TSUKIYOMI
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-white text-sm tracking-widest">
          <Link href="/">Главная</Link>
          <Link href="/menu">Меню</Link>
          <Link href="/reservation">Забронировать</Link>
          <Link href="/cart">Корзина</Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <span className="text-white text-sm hidden md:block">
            +998 (00) 000-00-00
          </span>
        </div>
      </div>
    </div>
  );
}