"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import Header from '@/components/Header';
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import Toast from "@/components/toast";

export default function CheckoutPage() {
    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        address: "",
        comment: "",
    });
    const { t } = useLanguage();
    const { items, clearCart } = useCartStore();
    const [phoneError, setPhoneError] = useState("");
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState("");
const [toastType, setToastType] = useState<"success" | "error">("success");

const showToast = (message: string, type: "success" | "error" = "success") => {
  setToast(message);
  setToastType(type);

  setTimeout(() => {
    setToast("");
  }, 2500);
};

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const handlePhoneChange = (value: string) => {
        const digits = value.replace(/\D/g, "").slice(0, 9);

        setForm({ ...form, phone: digits });

        if (digits.length === 9) {
            setPhoneError("");
        }
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (form.phone.length !== 9) {
            setPhoneError(t.phoneError);
            return;
        }
        if (items.length === 0) {
           showToast(t.cartEmptyAlert, "error");
            return;
        }

        setLoading(true);

        try {
            await fetch("http://localhost:4000/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customer: {
                        fullName: form.fullName,
                        phone: `+998 ${form.phone.slice(0, 2)} ${form.phone.slice(2, 5)} ${form.phone.slice(5, 7)} ${form.phone.slice(7, 9)}`,
                        address: form.address,
                        comment: form.comment,
                    },
                    items,
                    total,
                    status: "new",
                    createdAt: new Date().toISOString(),
                }),
            });

            clearCart();

            setForm({
                fullName: "",
                phone: "",
                address: "",
                comment: "",
            });

            showToast(t.orderSuccess, "success");
        } catch {
            showToast(t.orderError, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="bg-white text-gray-900">
            <Header />
            <section className="mx-auto max-w-6xl px-6 pt-32 pb-16">
                <p className="mb-2 text-sm font-semibold text-[#460003]">
                    {t.checkoutLabel}
                </p>

                <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                    {t.checkoutTitle} <br />
                    <span className="text-[#460003]">{t.checkoutTitleAccent}</span>
                </h1>

                {items.length === 0 ? (
                    <div className="mt-10 rounded-3xl border border-gray-200 bg-[#faf7f7] p-8">
                        <p className="text-gray-500">{t.emptyCart}</p>

                        <Link
                            href="/menu"
                            className="mt-6 inline-block rounded-xl bg-[#460003] px-6 py-3 text-white"
                        >
                            {t.goToMenu}
                        </Link>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]"
                    >
                        <div className="rounded-3xl border border-gray-200 bg-[#faf7f7] p-6 md:p-8">
                            <h2 className="mb-6 text-2xl font-bold">{t.customerData}</h2>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        {t.nameLabel}
                                    </label>

                                    <input
                                        required
                                        type="text"
                                        value={form.fullName}
                                        onChange={(e) =>
                                            setForm({ ...form, fullName: e.target.value })
                                        }
                                        placeholder={t.namePlaceholder}
                                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        {t.phoneLabel}
                                    </label>

                                    <div
                                        className={`flex items-center rounded-xl border bg-white px-4 py-3 ${phoneError
                                                ? "border-red-500"
                                                : "border-gray-200 focus-within:border-[#460003]"
                                            }`}
                                    >
                                        <span className="mr-2 text-gray-500">+998</span>

                                        <input
                                            required
                                            type="tel"
                                            value={form.phone}
                                            onChange={(e) => handlePhoneChange(e.target.value)}
                                            placeholder="90 000 00 00"
                                            className="w-full bg-transparent outline-none"
                                        />
                                    </div>

                                    {phoneError && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {phoneError}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-5">
                                <label className="mb-2 block text-sm font-semibold">
                                    {t.addressLabel}
                                </label>

                                <input
                                    required
                                    type="text"
                                    value={form.address}
                                    onChange={(e) =>
                                        setForm({ ...form, address: e.target.value })
                                    }
                                    placeholder={t.addressPlaceholder}
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
                                />
                            </div>

                            <div className="mt-5">
                                <label className="mb-2 block text-sm font-semibold">
                                    {t.commentLabel}
                                </label>

                                <textarea
                                    rows={4}
                                    value={form.comment}
                                    onChange={(e) =>
                                        setForm({ ...form, comment: e.target.value })
                                    }
                                    placeholder={t.commentPlaceholder}
                                    className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
                                />
                            </div>
                        </div>

                        <aside className="h-fit rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="text-xl font-bold">{t.yourOrder}</h2>

                            <div className="mt-5 space-y-3">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex justify-between gap-3 border-b border-gray-100 pb-3 text-sm"
                                    >
                                        <div>
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-gray-500">x {item.quantity}</p>
                                        </div>

                                        <p className="font-bold text-[#460003]">
                                            {(item.price * item.quantity).toLocaleString("ru-RU")} {t.currency}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 flex justify-between text-lg font-bold">
                                <span>{t.totalLabel}</span>
                                <span className="text-[#460003]">
                                    {total.toLocaleString("ru-RU")} {t.currency}
                                </span>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="mt-6 w-full rounded-xl bg-[#460003] px-5 py-3 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {loading ? t.placingOrder : t.checkoutOrder}
                            </button>
                        </aside>
                    </form>
                )}
            </section>
            <Toast message={toast} type={toastType} />
        </main>
    );
}