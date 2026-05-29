"use client";

import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-gray-200 bg-[#faf7f7]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.35em] text-[#460003]">
            {t.contactsLabel}
          </p>

          <h2 className="font-serif text-4xl text-gray-950">
            {t.contactTitle}
          </h2>

          <p className="mt-5 max-w-md leading-7 text-gray-600">
            {t.contactDesc}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-gray-400">{t.phoneLabel}</p>
              <p className="mt-1 font-medium text-[#460003]">{t.phone}</p>
            </div>

            <div>
              <p className="text-xs text-gray-400">{t.telegramLabel}</p>
              <p className="mt-1 font-medium text-[#460003]">@tsukiyomi</p>
            </div>

            <div>
              <p className="text-xs text-gray-400">{t.instagramLabel}</p>
              <p className="mt-1 font-medium text-[#460003]">@tsukiyomi</p>
            </div>

            <div>
              <p className="text-xs text-gray-400">{t.addressLabel}</p>
              <p className="mt-1 font-medium text-[#460003]" >{t.addressCity}</p>
              <p className="text-sm text-gray-500">{t.addressDesc}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=60.634162%2C41.555539&z=16&pt=60.634162,41.555539,pm2rdm"
              width="100%"
              height="320"
              frameBorder="0"
              allowFullScreen
            />
          </div>

          <p className="mt-4 text-sm text-gray-400">{t.mapNote}</p>
        </div>
      </div>

      <div className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-5 text-sm text-gray-500 md:flex-row">
          <p>{t.copyright}</p>

          <div className="flex gap-6">
            <Link href="#" className="hover:text-[#460003]">
              {t.privacy}
            </Link>
            <Link href="#" className="hover:text-[#460003]">
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}