
"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher() {
    const { language, setLanguage, isLanguageReady } = useLanguage();

    if (!isLanguageReady) {
        return (
            <div
                className="h-10 w-[108px] rounded-xl border border-slate-200 bg-white"
                aria-hidden="true"
            />
        );
    }

    return (
        <div
            role="group"
            aria-label="Select language"
            className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
        >
            <Languages
                size={17}
                className="ml-2 text-slate-500"
            />

            <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition ${
                    language === "en"
                        ? "bg-green-600 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                }`}
            >
                EN
            </button>

            <button
                type="button"
                onClick={() => setLanguage("bn")}
                aria-pressed={language === "bn"}
                className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition ${
                    language === "bn"
                        ? "bg-green-600 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                }`}
            >
                বাংলা
            </button>
        </div>
    );
}
