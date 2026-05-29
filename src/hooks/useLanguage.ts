"use client";

import { useEffect, useState } from "react";
import { Lang, translations } from "@/data/translations";

export function useLanguage() {
  const [lang, setLang] = useState<Lang>("ru");

  useEffect(() => {
    const loadLang = () => {
      const savedLang = localStorage.getItem("lang") as Lang | null;

      if (savedLang) {
        setLang(savedLang);
      }
    };

    const timer = setTimeout(loadLang, 0);

    window.addEventListener("languageChanged", loadLang);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("languageChanged", loadLang);
    };
  }, []);

  const t = translations[lang];

  return { lang, t, setLang};
}