"use client";

import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import type { Lang } from "@/data/translations";

type ProductCardProps = {
  item: MenuItem;
  lang: Lang;
  currency: string;
  onClick: (item: MenuItem) => void;
};

export default function ProductCard({
  item,
  lang,
  currency,
  onClick,
}: ProductCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(item)}
      className="flex min-h-[155px] overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-[#460003]/40 hover:shadow-md"
    >
      <div className="flex w-[42%] items-center justify-center bg-[#faf7f7] p-3">
        <Image
          src={item.image}
          alt={item.name[lang]}
          width={150}
          height={120}
          className="h-[120px] w-[150px] object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center px-5 py-4">
        <h3 className="text-lg font-bold">{item.name[lang]}</h3>

        <p className="mt-1 font-semibold text-[#460003]">
          {item.price.toLocaleString("ru-RU")} {currency}
        </p>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          {item.desc[lang]}
        </p>
      </div>
    </button>
  );
}