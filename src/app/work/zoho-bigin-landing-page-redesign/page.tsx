"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const sections = [
    { id: "project-overview", title: "Project Overview" },
    { id: "understanding-the-problem", title: "Understanding the Problem" },
    { id: "final-solution", title: "Final Solution" },
    { id: "reflection-learnings", title: "Reflection & Learnings" },
];

export default function ZohoBiginLandingPage() {
    const [activeSection, setActiveSection] = useState("");
    const [readingTime, setReadingTime] = useState(""); // Initialize to empty string or default string like "..."

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "0px 0px -50% 0px", threshold: 0.1 }
        );

        sections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const text = document.getElementById("main-content")?.innerText || "";
        const wpm = 200;
        const words = text.trim().split(/\s+/).length;
        const time = Math.ceil(words / wpm);
        setReadingTime(`${time} min`);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const yOffset = -50;
            const y =
                element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-white text-zinc-900 max-w-7xl mx-auto relative px-4">

            {/* FLOATING READING TIME */}
            {readingTime && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center px-6 py-3 rounded-full border border-white/20 bg-white/40 backdrop-blur-md shadow-sm pointer-events-none">
                    <p className="text-sm font-medium text-zinc-800">
                        Estimated Reading Time:{" "}
                        <span className="font-bold">{readingTime}</span>
                    </p>
                </div>
            )}

            {/* MAIN CONTENT */}

            <main id="main-content" className="w-full px-6 py-24 space-y-40">

                {/* PROJECT OVERVIEW */}

                <section id="project-overview" className="space-y-10">

                    <Image
                        src="/assets/images/bigin/hero-placeholder.png"
                        alt="Bigin Hero"
                        width={1200}
                        height={700}
                        className="rounded-2xl"
                    />

                    <div>
                        <h1 className="text-5xl primary-font font-medium">
                            Zoho Bigin Landing Page Redesign
                        </h1>

                        <p className="text-zinc-500 mt-2 uppercase tracking-widest text-sm">
                            Conversion Focused SaaS Landing Page
                        </p>

                        <p className="text-lg text-zinc-600 mt-6">
                            A conversion-focused redesign of the Zoho Bigin landing page
                            aimed at improving product clarity, communicating value
                            quickly, and increasing free trial signups through better
                            visual hierarchy, product storytelling, and strategic CTA
                            placements.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 text-sm">

                        <div>
                            <p className="text-zinc-400 uppercase">Role</p>
                            <p className="font-semibold">UI / UX Designer</p>
                        </div>

                        <div>
                            <p className="text-zinc-400 uppercase">Duration</p>
                            <p className="font-semibold">1 Day Exploration</p>
                        </div>

                        <div>
                            <p className="text-zinc-400 uppercase">Type</p>
                            <p className="font-semibold">Personal Concept Redesign</p>
                        </div>

                        <div>
                            <p className="text-zinc-400 uppercase">Platform</p>
                            <p className="font-semibold">Responsive Web</p>
                        </div>

                    </div>

                </section>

                {/* PROBLEM */}

                <section id="understanding-the-problem" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">Understanding the Problem</h2>

                    <p className="text-lg text-zinc-600">
                        Although Zoho Bigin offers powerful CRM capabilities for
                        small businesses, the landing page did not clearly communicate
                        the product value. New visitors struggled to quickly understand
                        what Bigin does and how it benefits their workflow.
                    </p>



                    <div className="space-y-4 text-zinc-600">

                        <p>• Product benefits were buried under feature-heavy text.</p>
                        <p>• The hero section lacked a strong value proposition.</p>
                        <p>• CTAs were not visually prioritized.</p>
                        <p>• Product screenshots lacked contextual explanation.</p>

                    </div>

                </section>

                {/* FINAL SOLUTION */}

                <section id="final-solution" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">Final Solution</h2>

                    <Image
                        src="/assets/images/bigin/final-placeholder.png"
                        alt="Final"
                        width={1200}
                        height={700}
                        className="rounded-xl"
                    />

                    <p className="text-lg text-zinc-600">
                        The final landing page communicates Bigin's value clearly in the
                        hero section, visually explains product capabilities, builds
                        trust through testimonials and integrations, and leads users
                        toward free trial signup through strategically placed CTAs.
                    </p>

                </section>

                {/* REFLECTION */}

                <section id="reflection-learnings" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">Reflection & Learnings</h2>

                    <p className="text-lg text-zinc-600">
                        This project reinforced the importance of clear messaging,
                        visual storytelling, and conversion psychology in SaaS landing
                        pages. A well structured page can significantly improve how
                        users understand a product and ultimately drive more
                        signups.
                    </p>

                </section>

            </main>

        </div>
    );
}