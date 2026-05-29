"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useLanguage } from "@/hooks/useLanguage";
import Image from "next/image";

export default function CartPage() {
  const { t } = useLanguage();
  const { items, addItem, decreaseItem, removeItem } = useCartStore();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="bg-[#f8f8f8] min-h-screen text-gray-900">
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <p className="text-sm text-[#460003] font-semibold mb-2">
          {t.cartLabel}
        </p>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          {t.cartTitle} <br />
          <span className="text-[#460003]">{t.cartTitleAccent}</span>
        </h1>

        {items.length === 0 ? (
          <div className="mt-10">
            <p className="text-gray-500">{t.emptyCart}</p>

            <Link
              href="/menu"
              className="mt-6 inline-block rounded-xl bg-[#460003] px-6 py-3 text-white"
            >
              {t.goToMenu}
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={24}
                    height={24}
                    className="h-24 w-24 rounded-xl object-cover"
                  />

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-bold">{item.name}</h3>

                      <p className="mt-1 font-semibold text-[#460003]">
                        {item.price.toLocaleString("ru-RU")} {t.currency}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => decreaseItem(item.id)}
                          className="h-8 w-8 rounded-full border border-gray-300"
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            addItem({
                              id: item.id,
                              name: item.name,
                              price: item.price,
                              image: item.image,
                            })
                          }
                          className="h-8 w-8 rounded-full border border-gray-300"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-red-500"
                      >
                        {t.remove}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-3xl border border-gray-200 bg-[#faf7f7] p-5">
              <h2 className="text-xl font-bold">{t.totalLabel}</h2>

              <p className="mt-4 text-2xl font-bold text-[#460003]">
                {total.toLocaleString("ru-RU")} {t.currency}
              </p>

              <Link
                href="/checkout"
                className="mt-6 block w-full rounded-xl bg-[#460003] px-5 py-3 text-center text-white hover:opacity-90"
              >
                {t.checkoutOrder}
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}