"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Header";

type PreorderItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
};

type Reservation = {
    id: number;
    fullName: string;
    phone: string;
    date: string;
    time: string;
    guests: number;
    comment: string;
    preorder: PreorderItem[];
    createdAt: string;
};

export default function AdminPage() {
    const [reservations, setReservations] = useState<Reservation[]>([]);

    const getReservations = async () => {
        const res = await fetch("http://localhost:4000/reservations");
        const data = await res.json();
        setReservations(data);
    };
    const deleteReservation = async (id: number) => {
        await fetch(`http://localhost:4000/reservations/${id}`, {
            method: "DELETE",
        });

        getReservations();
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            getReservations();
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    return (
        <main className="bg-white text-gray-900">
            <Navbar />
            <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
                <p className="text-sm text-[#460003] font-semibold mb-2">
                    ADMIN PANEL
                </p>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    Забронированные <br />
                    <span className="text-[#460003]">столы</span>
                </h1>

                <div className="mt-10 space-y-5">
                    {reservations.length === 0 ? (
                        <p className="text-gray-500">Пока бронирований нет.</p>
                    ) : (
                        reservations.map((item) => {
                            const total = item.preorder?.reduce(
                                (sum, food) => sum + food.price * food.quantity,
                                0
                            );

                            return (
                                <div
                                    key={item.id}
                                    className="rounded-2xl border border-gray-200 bg-[#faf7f7] p-6 shadow-sm"
                                >
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div>
                                            <h2 className="text-xl font-bold text-[#460003]">
                                                {item.fullName}
                                            </h2>

                                            <p className="mt-2 text-sm text-gray-600">
                                                Телефон: {item.phone}
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                Дата: {item.date}
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                Время: {item.time}
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                Гостей: {item.guests}
                                            </p>

                                            {item.comment && (
                                                <p className="mt-3 text-sm text-gray-600">
                                                    Комментарий: {item.comment}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <h3 className="font-bold">Предзаказ</h3>

                                            {item.preorder && item.preorder.length > 0 ? (
                                                <div className="mt-3 space-y-2">
                                                    {item.preorder.map((food) => (
                                                        <div
                                                            key={food.id}
                                                            className="flex justify-between border-b border-gray-200 pb-2 text-sm"
                                                        >
                                                            <span>
                                                                {food.name} x {food.quantity}
                                                            </span>

                                                            <span className="font-semibold text-[#460003]">
                                                                {(food.price * food.quantity).toLocaleString(
                                                                    "ru-RU"
                                                                )}{" "}
                                                                сум
                                                            </span>
                                                        </div>
                                                    ))}

                                                    <p className="pt-2 font-bold text-[#460003]">
                                                        Итого: {total.toLocaleString("ru-RU")} сум
                                                    </p>
                                                </div>
                                            ) : (
                                                <p className="mt-3 text-sm text-gray-500">
                                                    Без предзаказа
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="mt-6 flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => deleteReservation(item.id)}
                                            className="rounded-xl border border-[#460003] px-5 py-2 text-sm font-semibold text-[#460003] transition hover:bg-[#460003] hover:text-white"
                                        >
                                            Удалить
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </section>
        </main>
    );
}