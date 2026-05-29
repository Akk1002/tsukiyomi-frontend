"use client";

import Image from "next/image";
import { categories, menuSections, MenuItem, } from "@/data/menu";
import Header from "@/components/Header";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import ProductCard from "@/components/ProductCard";

export default function MenuPage() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("rolls");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState("");
  const addItem = useCartStore((state) => state.addItem);

  const filteredSections = menuSections.filter(
    (section) => section.category === activeCategory
  );

  const showToast = (message: string) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const handleAddToCart = (item: MenuItem) => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: item.id,
        name: item.name[lang],
        price: item.price,
        image: item.image,
      });
    }

    showToast(`${item.name[lang]} ${t.addedToCart}`);
    setSelectedItem(null);
    setQuantity(1);
  };


  return (
    <main className="bg-[#f8f8f8] text-gray-900">
      <Header />

      <section className="mx-auto max-w-6xl px-6 pt-32 pb-16">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold text-[#460003]">
            {t.menuLabel}
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            {t.menuTitleStart} <br />
            <span className="text-[#460003]">{t.menuTitleAccent}</span>
          </h1>

          <p className="mt-4 max-w-md text-gray-500">
            {t.menuDesc}
          </p>
        </div>
        <div className="mb-12 flex flex-wrap gap-4 border-b border-gray-200">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            const categoryTitle =
              category.id === "rolls"
                ? t.rolls
                : category.id === "hot"
                  ? t.hotMeals
                  : t.snacks;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={
                  isActive
                    ? "w-[190px] rounded-t-2xl border-2 border-[#460003] border-b-0 bg-white px-5 py-4 text-left"
                    : "w-[190px] px-5 py-4 text-left"
                }
              >
                <h3
                  className={
                    isActive
                      ? "text-lg font-bold text-[#460003]"
                      : "text-lg font-bold text-gray-700"
                  }
                >
                  {categoryTitle}
                </h3>

                <p className="mt-2 text-sm text-gray-400">{category.time}</p>
              </button>
            );
          })}
        </div>

        <div className="space-y-14">
          {filteredSections.map((section) => (
            <div key={section.id}>
              <div className="mb-7 flex items-center gap-4">
                <h2 className="text-2xl font-bold text-[#460003]">
                  {section.title[lang]}
                </h2>

                <div className="h-px flex-1 bg-[#460003]/15" />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {section.items.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    lang={lang}
                    currency={t.currency}
                    onClick={(item) => {
                      setSelectedItem(item);
                      setQuantity(1);
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="relative w-full max-w-5xl rounded-3xl bg-white p-6 shadow-2xl md:p-10">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-5 top-5 text-2xl text-gray-400 hover:text-[#460003]"
            >
              ×
            </button>

            <div className="grid gap-10 md:grid-cols-2">
              <div className="flex items-center justify-center rounded-2xl bg-[#faf7f7] p-8">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name[lang]}
                  width={420}
                  height={320}
                  className="h-[300px] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-center">
                <p className="mb-2 text-sm font-semibold text-[#460003]">
                  {t.detailsLabel}
                </p>

                <h2 className="text-3xl font-bold">{selectedItem.name[lang]}</h2>

                <p className="mt-4 text-sm text-gray-500">{t.composition}</p>
                <p className="mt-1 text-gray-700">{selectedItem.desc[lang]}</p>

                <div className="mt-8 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="h-10 w-10 rounded-full border border-gray-300 text-xl hover:border-[#460003] hover:text-[#460003]"
                  >
                    -
                  </button>

                  <span className="text-lg font-semibold">
                    {quantity} {t.pieces}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="h-10 w-10 rounded-full border border-gray-300 text-xl hover:border-[#460003] hover:text-[#460003]"
                  >
                    +
                  </button>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <p className="text-2xl font-bold text-[#460003]">
                    {(selectedItem.price * quantity).toLocaleString("ru-RU")}
                    <span className="ml-1 text-base text-gray-500">
                      {t.currency}
                    </span>
                  </p>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(selectedItem)}
                    className="rounded-lg bg-[#460003] px-6 py-3 text-sm text-white hover:opacity-90"
                  >
                    {t.toCart}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[60]">
          <div className="flex items-center gap-3 rounded-xl bg-[#460003] px-5 py-3 text-white shadow-lg animate-toast">
            <span>✔</span>
            <span className="text-sm">{toast}</span>
          </div>
        </div>
      )}
    </main>
  );
}