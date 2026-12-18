
import type { Metadata } from "next";

import AppNavigation from "@/components/AppNavigation";
import LanguageProvider from "@/context/LanguageContext";

import {
    Geist,
    Geist_Mono
} from "next/font/google";

import "./globals.css";
import "leaflet/dist/leaflet.css";

import ToastProvider from "@/components/ToastProvider";
import ApiAuthBootstrap from "@/components/ApiAuthBootstrap";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "EcoKnot",
    description: "Community Connected",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <LanguageProvider>
                    <ApiAuthBootstrap />
                    <ToastProvider />
                    <AppNavigation />
                    {children}
                </LanguageProvider>
            </body>
        </html>
    );
}
