"use client";

import { useState } from "react";
import Image from "next/image";
import { categories, menuSections } from "@/data/menu";
import Navbar from "@/components/Header";

type MenuItem = {
  id: number;
  name: string;
  price: number;
  desc: string;
  image: string;
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("rolls");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);

  const filteredSections = menuSections.filter(
    (section) => section.category === activeCategory
  );

  return (
    <main className="bg-[#f8f8f8] text-gray-900">
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <div className="mb-10">
          <p className="text-sm text-[#460003] font-semibold mb-2">
            МЕНЮ СУШИ-БАРА
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Выбери свои любимые <br />
            <span className="text-[#460003]">блюда</span>
          </h1>

          <p className="text-gray-500 mt-4 max-w-md">
            Роллы, горячие блюда и закуски — всё в одном меню.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mb-12 border-b border-gray-200">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={
                  isActive
                    ? "w-[190px] rounded-t-2xl border-2 border-[#460003] border-b-0 bg-white px-5 py-4 text-left"
                    : "w-[190px] px-5 py-4 text-left"
                }
              >
                <h3 className={isActive ? "text-lg font-bold text-[#460003]" : "text-lg font-bold text-gray-700"}>
                  {category.title}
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
                  {section.title}
                </h2>
                <div className="h-px flex-1 bg-[#460003]/15" />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(item);
                      setQuantity(1);
                    }}
                    className="flex min-h-[155px] overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-[#460003]/40 hover:shadow-md"
                  >
                    <div className="flex w-[42%] items-center justify-center bg-[#faf7f7] p-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={150}
                        height={120}
                        className="h-[120px] w-[150px] object-contain"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-center px-5 py-4">
                      <h3 className="text-lg font-bold">{item.name}</h3>
                      <p className="mt-1 font-semibold text-[#460003]">
                        {item.price} сум
                      </p>
                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="relative w-full max-w-5xl rounded-3xl bg-white p-6 md:p-10 shadow-2xl">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute right-5 top-5 text-2xl text-gray-400 hover:text-[#460003]"
            >
              ×
            </button>

            <div className="grid gap-10 md:grid-cols-2">
              <div className="flex items-center justify-center rounded-2xl bg-[#faf7f7] p-8">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  width={420}
                  height={320}
                  className="h-[300px] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-center">
                <p className="mb-2 text-sm font-semibold text-[#460003]">
                  ДЕТАЛИ БЛЮДА
                </p>

                <h2 className="text-3xl font-bold">{selectedItem.name}</h2>

                <p className="mt-4 text-sm text-gray-500">Состав:</p>
                <p className="mt-1 text-gray-700">{selectedItem.desc}</p>

                <p className="mt-6 text-sm text-gray-500">
                  Калорийность: 175 ккал на 100 г
                </p>

                <div className="mt-5 flex gap-3 text-sm">
                  <div className="rounded bg-gray-100 px-4 py-2">
                    <b>Б</b> 7 г
                  </div>
                  <div className="rounded bg-gray-100 px-4 py-2">
                    <b>Ж</b> 14 г
                  </div>
                  <div className="rounded bg-gray-100 px-4 py-2">
                    <b>У</b> 6 г
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="h-10 w-10 rounded-full border border-gray-300 text-xl"
                  >
                    -
                  </button>

                  <span className="text-lg font-semibold">{quantity} шт</span>

                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="h-10 w-10 rounded-full border border-gray-300 text-xl"
                  >
                    +
                  </button>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <p className="text-2xl font-bold text-[#460003]">
                    {(selectedItem.price * quantity).toLocaleString("ru-RU")}
                    <span className="ml-1 text-base text-gray-500">сум</span>
                  </p>

                  <button
                    onClick={() => {
                      alert(`${selectedItem.name} добавлено в корзину`);
                      setSelectedItem(null);
                    }}
                    className="rounded-lg bg-[#460003] px-8 py-3 text-white hover:opacity-90"
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
} 