"use client";


export default function MenuCard({ item }: any) {
  const add = useCart((s) => s.add);

  return (
    <div className="p-4 border rounded-xl">
      <img src={item.image} className="w-full" />
      <h3>{item.name}</h3>
      <p>{item.price}$</p>

      <button onClick={() => add({ ...item, quantity: 1 })}>
        В корзину
      </button>
    </div>
  );
}f