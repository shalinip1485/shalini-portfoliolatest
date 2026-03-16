"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLoading } from "./LoadingProvider";
import { useEffect, useState } from "react";

const creativePhrases = [
    "Curating the best pixels for your eyes...",
    "Our servers are doing pushups...",
    "Gathering digital wisdom...",
    "Polishing the portfolio...",
    "Brewing some creative energy...",
    "Aligning the design constellations...",
    "Designing the future, one byte at a time...",
    "Optimizing your experience...",
    "Loading pieces of inspiration...",
    "Preparing something special for you...",
    "Mixing some layout magic...",
    "Summoning the design spirits...",
    "Tuning the interface harmonics...",
    "Staging the creative showcase...",
    "Synchronizing with the creative cloud...",
];

export default function PageLoader() {
    const { isLoading } = useLoading();
    const [phrase, setPhrase] = useState("");

    useEffect(() => {
        if (isLoading) {
            const randomIndex = Math.floor(Math.random() * creativePhrases.length);
            setPhrase(creativePhrases[randomIndex]);
        }
    }, [isLoading]);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-3xl"
                >
                    <div className="relative w-32 h-32 mb-12 flex items-center justify-center">
                        {/* Elegant multi-ring loader */}
                        <motion.div
                            className="absolute inset-0 border-[1px] border-black/10 dark:border-white/10 rounded-full"
                            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="w-16 h-16 border-2 border-black dark:border-white rounded-full border-t-transparent"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute w-20 h-20 border border-black/20 dark:border-white/20 rounded-full border-b-transparent"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                    </div>

                    <div className="overflow-hidden h-8">
                        <motion.p
                            key={phrase}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="text-xl md:text-2xl font-medium text-black dark:text-white font-instrument-serif italic text-center px-4"
                        >
                            {phrase}
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
