"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { menuSections } from "@/data/menu";
import Header from "@/components/Header";
import type { MenuItem } from "@/data/menu";
import { useLanguage } from "@/hooks/useLanguage";
type PreorderItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
};

const getPriceNumber = (price: number | string) => {
    if (typeof price === "number") return price;
    return Number(price.replace(".", ""));
};

export default function PreorderPage() {
    const router = useRouter();
    const [items, setItems] = useState<PreorderItem[]>([]);
    const [toast, setToast] = useState("");
    const { lang, t } = useLanguage();
    
    
 

    useEffect(() => {
        const timer = setTimeout(() => {
            const saved = localStorage.getItem("preorder");

            if (saved) {
                const parsed = JSON.parse(saved);

                const fixed = parsed.map((item: PreorderItem) => ({
                    ...item,
                    price:
                        typeof item.price === "number"
                            ? item.price
                            : Number(String(item.price).replace(".", "")),
                }));

                setItems(fixed);
            }
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    const addItem = (item: MenuItem) => {
        const price = getPriceNumber(item.price);

        setItems((prev) => {
            const exists = prev.find((i) => i.id === item.id);

            if (exists) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }

            return [
                ...prev,
                {
                    id: item.id,
                    name: item.name[lang],
                    price,
                    quantity: 1,
                },
            ];
        });
        setToast(`${item.name[lang]} ${t.itemAdded}`);

        setTimeout(() => {
            setToast("");
        }, 2000);
    };

    const removeItem = (id: number) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };
    const increaseItem = (id: number) => {
  setItems((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
  );
};

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const savePreorder = () => {
        localStorage.setItem("preorder", JSON.stringify(items));
        router.push("/reservation");
    };

    const clearPreorder = () => {
        localStorage.removeItem("preorder");
        setItems([]);
    };



    return (
        <main className="bg-[#f8f8f8] text-gray-900">

            <Header />

            <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
                <p className="text-sm text-[#460003] font-semibold mb-2">
                    {t.preorder}
                </p>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    {t.preorderPageTitle} <br />
                    <span className="text-[#460003]">{t.preorderPageAccent}</span>
                </h1>

                <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
                    <div className="space-y-10">
                        {menuSections.map((section) => (
                            <div key={section.id}>
                                <h2 className="mb-5 text-2xl font-bold text-[#460003]">
                                    {section.title[lang]}
                                </h2>

                                <div className="grid gap-4 md:grid-cols-2">
                                    {section.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                                        >
                                            <h3 className="font-bold">{item.name[lang]}</h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                {item.desc[lang]}
                                            </p>

                                            <div className="mt-4 flex items-center justify-between">
                                                <p className="font-bold text-[#460003]">
                                                    {getPriceNumber(item.price).toLocaleString("ru-RU")}{" "}
                                                    {t.currency}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() => addItem(item)}
                                                    className="rounded-lg bg-[#460003] px-4 py-2 text-sm text-white hover:opacity-90"
                                                >
                                                    {t.addToCart}
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <aside className="h-fit rounded-3xl border border-gray-200 bg-[#faf7f7] p-5">
                        <h2 className="text-xl font-bold">{t.preorderTitle}</h2>

                        {items.length === 0 ? (
                            <p className="mt-4 text-sm text-gray-500">
                                {t.preorderEmpty}
                            </p>
                        ) : (
                            <div className="mt-4 space-y-3">
                                {items.map((item) => (
                                    <div key={item.id} className="border-b border-gray-200 pb-3">
                                        <div className="flex justify-between gap-3">
                                            <p className="font-semibold">
                                                {item.name} x {item.quantity}
                                            </p>

                                            <p className="font-semibold text-[#460003]">
                                                {(item.price * item.quantity).toLocaleString("ru-RU")}{" "}
                                                {t.currency}
                                            </p>
                                        </div>

                                        <div className="mt-2 flex items-center gap-3">
                                            <button
                                                type="button"
                                                onClick={() => removeItem(item.id)}
                                                className="h-8 w-8 rounded-full border border-gray-300 hover:border-[#460003] hover:text-[#460003]"
                                            >
                                                -
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                type="button"
                                                onClick={() => increaseItem(item.id)}
                                                className="h-8 w-8 rounded-full border border-gray-300 hover:border-[#460003] hover:text-[#460003]"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <p className="pt-3 text-lg font-bold text-[#460003]">
                                    {t.totalLabel} {total.toLocaleString("ru-RU")} {t.currency}
                                </p>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={savePreorder}
                            className="mt-6 w-full rounded-xl bg-[#460003] px-5 py-3 text-white hover:opacity-90"
                        >
                            {t.backToReservation}
                        </button>

                        {items.length > 0 && (
                            <button
                                type="button"
                                onClick={clearPreorder}
                                className="mt-3 w-full rounded-xl border border-[#460003] px-5 py-3 text-[#460003] hover:bg-[#460003] hover:text-white"
                            >
                                {t.clearPreorder}
                            </button>
                        )}
                    </aside>
                </div>
            </section>
            {toast && (
                <div className="fixed bottom-6 right-6 z-50">
                    <div className="flex items-center gap-3 rounded-xl bg-[#460003] px-5 py-3 text-white shadow-lg">
                        <span className="text-lg">✔</span>
                        <span className="text-sm">{toast}</span>
                    </div>
                </div>
            )}
        </main>
    );
}