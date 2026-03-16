"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface LoadingContextType {
    isLoading: boolean;
    startLoading: () => void;
    stopLoading: () => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(false);
    const pathname = usePathname();
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const startLoading = () => {
        // Clear any existing timer
        if (timerRef.current) clearTimeout(timerRef.current);

        // Only show loader if it takes more than 150ms
        timerRef.current = setTimeout(() => {
            setIsLoading(true);
        }, 150);
    };

    const stopLoading = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setIsLoading(false);
    };

    // Automatically stop loading and clear timers when the pathname changes
    useEffect(() => {
        const handlePathChange = () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            // Hide loader immediately on path change for snappiness
            setIsLoading(false);
        };

        handlePathChange();

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [pathname]);

    return (
        <LoadingContext.Provider value={{ isLoading, startLoading, stopLoading }}>
            {children}
        </LoadingContext.Provider>
    );
}

export function useLoading() {
    const context = useContext(LoadingContext);
    if (context === undefined) {
        throw new Error("useLoading must be used within a LoadingProvider");
    }
    return context;
}
