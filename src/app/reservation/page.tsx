"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useLanguage } from "@/hooks/useLanguage";
import Toast from "@/components/toast";

const timeSlots = [
  "10:00", "10:30",
  "11:00", "11:30",
  "12:00", "12:30",
  "13:00", "13:30",
  "14:00", "14:30",
  "15:00", "15:30",
  "16:00", "16:30",
  "17:00", "17:30",
  "18:00", "18:30",
  "19:00", "19:30",
  "20:00", "20:30",
  "21:00", "21:30",
  "22:00", "22:30",
];

type PreorderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export default function ReservationPage() {
  const emptyForm = {
    fullName: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    comment: "",
  };

  const [phoneError, setPhoneError] = useState("");
  const [preorder, setPreorder] = useState<PreorderItem[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();
  const [toast, setToast] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast(message);
    setToastType(type);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      const savedPreorder = localStorage.getItem("preorder");
      const savedForm = localStorage.getItem("reservationForm");

      if (savedPreorder) {
        const parsed = JSON.parse(savedPreorder);

        const fixed = parsed.map((item: PreorderItem) => ({
          ...item,
          price:
            typeof item.price === "number"
              ? item.price
              : Number(String(item.price).replace(".", "")),
        }));

        setPreorder(fixed);
      }

      if (savedForm) {
        setForm(JSON.parse(savedForm));
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const updateForm = (newForm: typeof emptyForm) => {
    setForm(newForm);
    localStorage.setItem("reservationForm", JSON.stringify(newForm));
  };

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 9);

    setForm({ ...form, phone: digits });

    if (digits.length === 9) {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.time) {
      showToast(t.selectReservationTime, "error");
      return;
    }

    if (form.phone.length !== 9) {
      setPhoneError("Введите корректный номер телефона");
      return;
    }
    setLoading(true);

    try {
      await fetch("http://localhost:4000/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          phone: `+998 ${form.phone.slice(0, 2)} ${form.phone.slice(2, 5)} ${form.phone.slice(5, 7)} ${form.phone.slice(7, 9)}`,
          preorder,
          createdAt: new Date().toISOString(),
        }),
      });

      localStorage.removeItem("preorder");
      localStorage.removeItem("reservationForm");

      setPreorder([]);
      setForm(emptyForm);

      showToast(t.reservationSuccess, "success");
    } catch {
      showToast(t.reservationError, "error");
    } finally {
      setLoading(false);
    }
  };

  const isFormValid =
    form.fullName.trim().length > 1 &&
    form.phone.length === 9 &&
    form.date &&
    form.time &&
    Number(form.guests) > 0;

  return (
    <main className="bg-[#f8f8f8] text-gray-900">
      <Header />
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <div className="mb-10">
          <p className="text-sm text-[#460003] font-semibold mb-2">
            {t.reservationLabel}
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            {t.reservationTitleStart} <br />
            <span className="text-[#460003]">{t.reservationTitleAccent}</span>
          </h1>

          <p className="text-gray-500 mt-4 max-w-md">
            {t.reservationDesc}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-4xl rounded-3xl border border-gray-200 bg-[#faf7f7] p-6 md:p-8 shadow-sm"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                {t.nameLabel}
              </label>
              <input
                required
                type="text"
                placeholder={t.namePlaceholder}
                value={form.fullName}
                onChange={(e) =>
                  updateForm({ ...form, fullName: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                {t.phoneNumberLabel}
              </label>

              <div
                className={`flex items-center rounded-xl border bg-white px-4 py-3 ${phoneError ? "border-red-500" : "border-gray-200 focus-within:border-[#460003]"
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
                <p className="mt-2 text-sm text-red-500">{phoneError}</p>
              )}
            </div>


            <div>
              <label className="mb-2 block text-sm font-semibold">
                {t.dateLabel}
              </label>
              <input
                required
                type="date"
                value={form.date}
                onChange={(e) =>
                  updateForm({ ...form, date: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                {t.guestsLabel}
              </label>

              <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-4 py-2">
                <button
                  type="button"
                  onClick={() =>
                    updateForm({ ...form, guests: Math.max(1, form.guests - 1) })
                  }
                  className="h-9 w-9 rounded-full border border-gray-300 text-xl hover:border-[#460003] hover:text-[#460003]"
                >
                  -
                </button>

                <span className="w-12 text-center text-lg font-semibold">
                  {form.guests}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    updateForm({ ...form, guests: Math.max(1, form.guests + 1) })
                  }
                  className="h-9 w-9 rounded-full border border-gray-300 text-xl hover:border-[#460003] hover:text-[#460003]"
                >
                  +
                </button>

                <span className="text-sm text-gray-500">{t.personText}</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-3 block text-sm font-semibold">
              {t.chooseTime}
            </label>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {timeSlots.map((slot) => {
                const isActive = form.time === slot;

                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => updateForm({ ...form, time: slot })}
                    className={
                      isActive
                        ? "rounded-xl bg-[#460003] px-4 py-3 text-sm font-semibold text-white"
                        : "rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:border-[#460003] hover:text-[#460003]"
                    }
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            {!form.time && (
              <p className="mt-2 text-xs text-gray-400">
                {t.timeHelpText}
              </p>
            )}
          </div>

          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg">{t.preorderBlockTitle}</h3>
                <p className="text-sm text-gray-500">
                  {t.preorderBlockDesc}
                </p>
              </div>

              <Link
                href="/preorder"
                className="rounded-xl bg-[#460003] px-5 py-3 text-white hover:opacity-90"
              >
                {t.makePreorder}
              </Link>
            </div>

            {preorder.length > 0 && (
              <div className="mt-5 space-y-3">
                {preorder.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between border-b border-gray-100 pb-2 text-sm"
                  >
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span className="font-semibold text-[#460003]">
                      {(item.price * item.quantity).toLocaleString("ru-RU")} {t.currency}
                    </span>
                  </div>
                ))}

                <p className="pt-2 font-bold text-[#460003]">
                  Итого:{" "}
                  {preorder
                    .reduce((sum, item) => sum + item.price * item.quantity, 0)
                    .toLocaleString("ru-RU")}{" "}
                  {t.currency}
                </p>
              </div>
            )}
          </div>
          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold">
              {t.reservationCommentLabel}
            </label>

            <textarea
              rows={4}
              placeholder={t.reservationCommentPlaceholder}
              value={form.comment}
              onChange={(e) => updateForm({ ...form, comment: e.target.value })}
              className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
            />
          </div>

          <button
            type="submit"
            disabled={!isFormValid || loading}
            className="mt-6 rounded-xl bg-[#460003] px-8 py-3 text-white shadow transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? t.sending : t.submitReservation}
          </button>
        </form>
      </section>
      <Toast message={toast} type={toastType} />
    </main>
  );
}