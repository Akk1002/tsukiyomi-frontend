"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";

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

  const [preorder, setPreorder] = useState<PreorderItem[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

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
    let digits = value.replace(/\D/g, "");

    if (!digits.startsWith("998")) {
      digits = "998" + digits;
    }

    digits = digits.slice(0, 12);

    let formatted = "+998";

    if (digits.length > 3) {
      formatted += " " + digits.slice(3, 5);
    }
    if (digits.length > 5) {
      formatted += " " + digits.slice(5, 8);
    }
    if (digits.length > 8) {
      formatted += " " + digits.slice(8, 10);
    }
    if (digits.length > 10) {
      formatted += " " + digits.slice(10, 12);
    }

    updateForm({ ...form, phone: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.time) {
      alert("Выберите время бронирования");
      return;
    }
    const isValidPhone = form.phone.replace(/\D/g, "").length === 12;

    if (!isValidPhone) {
      alert("Введите корректный номер телефона");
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
          preorder,
          createdAt: new Date().toISOString(),
        }),
      });

      localStorage.removeItem("preorder");
      localStorage.removeItem("reservationForm");

      setPreorder([]);
      setForm(emptyForm);

      alert("Бронирование отправлено ✅");
    } catch {
      alert("Ошибка отправки бронирования");
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="bg-[#f8f8f8] text-gray-900">
      <Header />
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <div className="mb-10">
          <p className="text-sm text-[#460003] font-semibold mb-2">
            БРОНИРОВАНИЕ СТОЛА
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Забронируйте столик <br />
            <span className="text-[#460003]">и оформите предзаказ</span>
          </h1>

          <p className="text-gray-500 mt-4 max-w-md">
            Укажите данные, дату, время визита и блюда, которые нужно
            подготовить заранее.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-4xl rounded-3xl border border-gray-200 bg-[#faf7f7] p-6 md:p-8 shadow-sm"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Имя
              </label>
              <input
                required
                type="text"
                placeholder="Максим"
                value={form.fullName}
                onChange={(e) =>
                  updateForm({ ...form, fullName: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Номер телефона
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="+998 90 000 00 00"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Дата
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
                Количество гостей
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

                <span className="text-sm text-gray-500">человек</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-3 block text-sm font-semibold">
              Выберите время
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
                Выберите удобное время для бронирования.
              </p>
            )}
          </div>

          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg">Предзаказ на стол</h3>
                <p className="text-sm text-gray-500">
                  Выберите блюда заранее, чтобы мы подготовили их к вашему приходу.
                </p>
              </div>

              <Link
                href="/preorder"
                className="rounded-xl bg-[#460003] px-5 py-3 text-white hover:opacity-90"
              >
                Сделать предзаказ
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
                      {(item.price * item.quantity).toLocaleString("ru-RU")} сум
                    </span>
                  </div>
                ))}

                <p className="pt-2 font-bold text-[#460003]">
                  Итого:{" "}
                  {preorder
                    .reduce((sum, item) => sum + item.price * item.quantity, 0)
                    .toLocaleString("ru-RU")}{" "}
                  сум
                </p>
              </div>
            )}
          </div>
          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold">
              Комментарий к бронированию
            </label>

            <textarea
              rows={4}
              placeholder="Например: стол у окна, без васаби, детский стул..."
              value={form.comment}
              onChange={(e) => updateForm({ ...form, comment: e.target.value })}
              className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#460003]"
            />
          </div>

          <button
            type="submit"
            disabled={!form.time || loading}
            className="mt-6 rounded-xl bg-[#460003] px-8 py-3 text-white shadow transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "Отправка..." : "Забронировать стол"}
          </button>
        </form>
      </section>
    </main>
  );
}