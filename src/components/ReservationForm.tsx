"use client";

import { useState } from "react";

export default function ReservationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: 2,
  });

  const submit = () => {
    console.log("Reservation:", form);

    alert("Заявка отправлена (демо)");
  };

  return (
    <div className="flex flex-col gap-2">
      <input placeholder="Имя" onChange={(e) => setForm({...form, name: e.target.value})} />
      <input placeholder="Телефон" onChange={(e) => setForm({...form, phone: e.target.value})} />
      <input type="datetime-local" onChange={(e) => setForm({...form, date: e.target.value})} />

      <button onClick={submit}>
        Забронировать
      </button>
    </div>
  );
}