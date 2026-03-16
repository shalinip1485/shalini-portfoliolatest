import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";

import SmoothScroll from "@/components/SmoothScroll";
import { Toaster } from "@/components/ui/sonner";

const instrumentSerif = localFont({
    src: "./assets/fonts/Instrument_Serif/InstrumentSerif-Regular.ttf",
    variable: "--font-instrument-serif",
    weight: "400",
});

export const metadata: Metadata = {
    title: "Shalini - Portfolio",
    description: "Portfolio website for Shalini - shalinip.tech",
    icons: {
        icon: '/assets/images/shalini-img.svg',
    },
};

import { LoadingProvider } from "@/components/LoadingProvider";
import PageLoader from "@/components/PageLoader";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`antialiased ${instrumentSerif.variable}`}>
                <LoadingProvider>
                    <PageLoader />
                    <SmoothScroll>
                        <Navigation />
                        {children}
                    </SmoothScroll>
                </LoadingProvider>
                <Toaster />
            </body>
        </html>
    );
}

