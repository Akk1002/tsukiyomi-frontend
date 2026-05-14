"use client";

import { useEffect, useState } from "react";
import Header from '@/components/Header';

type FoodItem = {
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
  comment?: string;
  preorder: FoodItem[];
};

type Order = {
  id: number;
  customer: {
    fullName: string;
    phone: string;
    address: string;
    comment?: string;
  };
  items: FoodItem[];
  total: number;
  status: string;
  createdAt: string;
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"reservations" | "orders">(
    "reservations"
  );

  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const getData = async () => {
    const reservationsRes = await fetch("http://localhost:4000/reservations");
    const ordersRes = await fetch("http://localhost:4000/orders");

    setReservations(await reservationsRes.json());
    setOrders(await ordersRes.json());
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getData();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const deleteReservation = async (id: number) => {
    await fetch(`http://localhost:4000/reservations/${id}`, {
      method: "DELETE",
    });

    getData();
  };

  const deleteOrder = async (id: number) => {
    await fetch(`http://localhost:4000/orders/${id}`, {
      method: "DELETE",
    });

    getData();
  };

  return (
    <main className="min-h-screen bg-[#f8f8f8] text-gray-900">
        <Header/>
      <section className="mx-auto max-w-6xl px-6 pt-32 pb-16">
        <p className="mb-2 text-sm font-semibold text-[#460003]">
          ADMIN PANEL
        </p>

        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          Панель <br />
          <span className="text-[#460003]">администратора</span>
        </h1>

        <div className="mt-10 flex gap-4 border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveTab("reservations")}
            className={
              activeTab === "reservations"
                ? "rounded-t-2xl border-2 border-[#460003] border-b-0 bg-white px-6 py-4 font-bold text-[#460003]"
                : "px-6 py-4 font-bold text-gray-500"
            }
          >
            Бронирования ({reservations.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={
              activeTab === "orders"
                ? "rounded-t-2xl border-2 border-[#460003] border-b-0 bg-white px-6 py-4 font-bold text-[#460003]"
                : "px-6 py-4 font-bold text-gray-500"
            }
          >
            Заказы ({orders.length})
          </button>
        </div>

        {activeTab === "reservations" && (
          <div className="mt-8 space-y-5">
            {reservations.length === 0 ? (
              <p className="text-gray-500">Пока бронирований нет.</p>
            ) : (
              reservations.map((item) => {
                const total =
                  item.preorder?.reduce(
                    (sum, food) => sum + food.price * food.quantity,
                    0
                  ) || 0;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <h2 className="text-xl font-bold text-[#460003]">
                          {item.fullName}
                        </h2>

                        <p className="mt-3 text-sm text-gray-600">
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
                                className="flex justify-between border-b border-gray-100 pb-2 text-sm"
                              >
                                <span>
                                  {food.name} x {food.quantity}
                                </span>

                                <span className="font-semibold text-[#460003]">
                                  {(
                                    food.price * food.quantity
                                  ).toLocaleString("ru-RU")}{" "}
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
        )}

        {activeTab === "orders" && (
          <div className="mt-8 space-y-5">
            {orders.length === 0 ? (
              <p className="text-gray-500">Пока заказов нет.</p>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h2 className="text-xl font-bold text-[#460003]">
                        {order.customer.fullName}
                      </h2>

                      <p className="mt-3 text-sm text-gray-600">
                        Телефон: {order.customer.phone}
                      </p>

                      <p className="text-sm text-gray-600">
                        Адрес: {order.customer.address}
                      </p>

                      <p className="text-sm text-gray-600">
                        Статус: {order.status}
                      </p>

                      {order.customer.comment && (
                        <p className="mt-3 text-sm text-gray-600">
                          Комментарий: {order.customer.comment}
                        </p>
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold">Состав заказа</h3>

                      <div className="mt-3 space-y-2">
                        {order.items.map((food) => (
                          <div
                            key={food.id}
                            className="flex justify-between border-b border-gray-100 pb-2 text-sm"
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
                          Итого: {order.total.toLocaleString("ru-RU")} сум
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => deleteOrder(order.id)}
                      className="rounded-xl border border-[#460003] px-5 py-2 text-sm font-semibold text-[#460003] transition hover:bg-[#460003] hover:text-white"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </main>
  );
}