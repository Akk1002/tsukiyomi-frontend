"use client";
import Image from "next/image";
import { MenuItem, popularItems } from "@/data/menu";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import {  useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export default function Home() {
  const { lang, t } = useLanguage();
  const addItem = useCartStore((state) => state.addItem);
  const [toast, setToast] = useState("");

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name[lang],
      price: item.price,
      image: item.image,
    });

    setToast(`${item.name[lang]} ${t.addedToCart}`);

    setTimeout(() => {
      setToast("");
    }, 2000);
  };
  
  return (
    <main className="bg-[#f8f8f8] text-gray-900">
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm text-[#460003] font-semibold mb-2">
            {t.heroLabel}
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            {t.heroTitleStart} <br />
            <span className="text-[#460003]">{t.heroTitleAccent}</span>{" "}
            {t.heroTitleEnd}
          </h1>

          <p className="text-gray-500 mt-4 max-w-md">
            {t.heroDesc}
          </p>

          <Link
            href="/menu"
            className="mt-6 inline-block rounded-lg bg-[#460003] px-6 py-3 text-white shadow hover:opacity-90 transition"
          >
            {t.orderNow}
          </Link>
        </div>

        <div className="flex justify-center">
          <Image
            src="/sushi_main.jpg"
            alt="sushi"
            width={350}
            height={350}
            className="rounded-full shadow-lg"
          />
        </div>
      </section>

      {/* BEST SELLER */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-center text-[#460003] font-semibold">
          {t.menu}
        </p>

        <h2 className="text-center text-3xl font-bold mb-10">
          {t.popular}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {popularItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow transition hover:shadow-md"
            >

              <div className="relative h-[230px] w-full">
                <Image
                  src={item.image}
                  alt={item.name[lang]}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>

              <h3 className="mt-3 font-semibold">{item.name[lang]}</h3>

              <p className="text-gray-500 text-sm">{item.desc[lang]}</p>

              <div className="flex justify-between items-center mt-3">
                <span className="font-bold text-[#460003]">
                  {item.price.toLocaleString("ru-RU")} сум
                </span>

                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className="bg-[#460003] text-white px-3 py-1 rounded hover:opacity-90"
                >
                  {t.order}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/menu"
            className="rounded-xl bg-[#460003] px-8 py-3 text-white font-semibold transition hover:opacity-90"
          >
            {t.viewFullMenu}
          </Link>
        </div>

        {toast && (
          <div className="fixed bottom-6 right-6 z-50">
            <div className="flex items-center gap-3 rounded-xl bg-[#460003] px-5 py-3 text-white shadow-lg animate-toast">
              <span>✔</span>
              <span className="text-sm">{toast}</span>
            </div>
          </div>
        )}
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative flex justify-center">
          <Image
            src="/sushi-about-1.jpg"
            alt="sushi-about-1"
            width={300}
            height={400}
            className="w-[300px] h-[400px] object-cover rounded-xl"
          />
          <Image
            src="/sushi-about-2.jpg"
            alt="sushi-about-2"
            width={200}
            height={200}
            className="absolute bottom-[-30px] left-[-30px] w-[200px] h-[200px] object-cover rounded-xl shadow-lg"
          />

          <div className="absolute right-[-40px] top-20 grid grid-cols-5 gap-2">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 bg-[#460003]/40 rounded-full"
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-2">{t.aboutLabel}</p>

          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            {t.aboutTitle}
          </h2>

          <p className="text-gray-500 mt-4">
            {t.aboutDesc}
          </p>

          <div className="mt-6 space-y-3">
            {[t.feature1, t.feature2, t.feature3].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center bg-[#460003] text-white text-xs rounded">
                  ✓
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      =    </main>
  );
}