
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode
} from "react";

export type Language = "en" | "bn";

interface LanguageContextType {
    language: Language;
    setLanguage: (language: Language) => void;
    isLanguageReady: boolean;
}

const LANGUAGE_STORAGE_KEY = "ecoknot-language";

const LanguageContext = createContext<LanguageContextType | undefined>(
    undefined
);

export default function LanguageProvider({
    children
}: {
    children: ReactNode;
}) {
    const [language, setLanguageState] = useState<Language>("en");
    const [isLanguageReady, setIsLanguageReady] = useState(false);

    useEffect(() => {
        const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

        if (savedLanguage === "bn" || savedLanguage === "en") {
            setLanguageState(savedLanguage);
        }

        setIsLanguageReady(true);

        function handleStorageChange(event: StorageEvent) {
            if (event.key === LANGUAGE_STORAGE_KEY) {
                if (event.newValue === "bn" || event.newValue === "en") {
                    setLanguageState(event.newValue);
                } else {
                    setLanguageState("en");
                }
            }
        }

        window.addEventListener("storage", handleStorageChange);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    useEffect(() => {
        if (!isLanguageReady) {
            return;
        }

        document.documentElement.lang = language;

        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    }, [language, isLanguageReady]);

    const setLanguage = useCallback((nextLanguage: Language) => {
        setLanguageState(nextLanguage);
    }, []);

    const contextValue = useMemo(
        () => ({
            language,
            setLanguage,
            isLanguageReady
        }),
        [language, setLanguage, isLanguageReady]
    );

    return (
        <LanguageContext.Provider value={contextValue}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            "useLanguage must be used inside LanguageProvider"
        );
    }

    return context;
}
