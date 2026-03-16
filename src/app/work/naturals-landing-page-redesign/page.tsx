"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const sections = [
    { id: "project-overview", title: "Project Overview" },
    { id: "understanding-the-problem", title: "Understanding the Problem" },
    { id: "final-solution", title: "Final Solution" },
    { id: "reflection-learnings", title: "Reflection & Learnings" },
];

export default function NaturalsLandingPageCaseStudy() {
    const [activeSection, setActiveSection] = useState("");
    const [readingTime, setReadingTime] = useState("");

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

    return (
        <div className="flex flex-col min-h-screen bg-white text-zinc-900 max-w-7xl mx-auto relative px-4">

            {/* FLOATING CONTROLS */}

            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col md:flex-row items-center justify-center gap-3 px-4 md:px-0 pointer-events-none">

                {readingTime && (
                    <div className="flex items-center justify-center px-6 py-3 rounded-full border border-white/20 bg-white/40 backdrop-blur-md shadow-sm">
                        <p className="text-sm font-medium text-zinc-800">
                            Estimated Reading Time:{" "}
                            <span className="font-bold">{readingTime}</span>
                        </p>
                    </div>
                )}

            </div>

            {/* MAIN CONTENT */}

            <main id="main-content" className="w-full px-6 py-24 space-y-40">

                {/* PROJECT OVERVIEW */}

                <section id="project-overview" className="space-y-10">

                    <Image
                        src="/assets/images/naturals/naturals-hero.png"
                        alt="Naturals Landing Page Hero"
                        width={1200}
                        height={700}
                        className="rounded-2xl"
                    />

                    <div>

                        <h1 className="text-5xl primary-font font-medium">
                            Naturals Salon – Landing Page Redesign
                        </h1>

                        <p className="text-zinc-500 mt-2 uppercase tracking-widest text-sm">
                            Conversion Focused Beauty Salon Landing Page
                        </p>

                        <p className="text-lg text-zinc-600 mt-6">
                            Naturals is one of India's largest salon chains with hundreds of
                            locations across the country. However, many salon websites fail to
                            clearly guide users toward the most important action — booking an
                            appointment.
                        </p>

                        <p className="text-lg text-zinc-600 mt-4">
                            This redesign focuses on improving visual hierarchy, highlighting
                            service offerings, and strategically placing call-to-action buttons
                            to increase appointment bookings.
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
                            <p className="font-semibold">Landing Page Redesign</p>
                        </div>

                        <div>
                            <p className="text-zinc-400 uppercase">Platform</p>
                            <p className="font-semibold">Responsive Web</p>
                        </div>

                    </div>

                </section>

                {/* PROBLEM */}

                <section id="understanding-the-problem" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">
                        Understanding the Problem
                    </h2>

                    <p className="text-lg text-zinc-600">
                        Many salon websites prioritize showcasing services but fail to
                        clearly guide users toward booking an appointment. Visitors often
                        browse services but leave without taking action.
                    </p>

                    <div className="space-y-4 text-zinc-600">

                        <p>• Weak call-to-action visibility.</p>
                        <p>• Service information scattered across the page.</p>
                        <p>• Lack of trust signals and social proof.</p>
                        <p>• Promotional offers not highlighted effectively.</p>

                    </div>

                </section>

                {/* FINAL SOLUTION */}

                <section id="final-solution" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">
                        Final Solution
                    </h2>

                    <Image
                        src="/assets/images/naturals/naturals-full-page.png"
                        alt="Naturals Landing Page Design"
                        width={1200}
                        height={700}
                        className="rounded-xl"
                    />

                    <p className="text-lg text-zinc-600">
                        The redesigned landing page focuses on communicating beauty,
                        trust, and convenience. A strong hero section highlights the brand
                        promise while guiding users toward scheduling their first
                        appointment.
                    </p>

                    <p className="text-lg text-zinc-600">
                        Promotional offers such as first-visit discounts are clearly
                        showcased to encourage new customers to try the service.
                    </p>

                    <p className="text-lg text-zinc-600">
                        Key sections including services, testimonials, and franchise
                        opportunities build credibility while keeping the booking action
                        visible throughout the page.
                    </p>

                </section>

                {/* REFLECTION */}

                <section id="reflection-learnings" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">
                        Reflection & Learnings
                    </h2>

                    <p className="text-lg text-zinc-600">
                        Designing service-based landing pages requires balancing brand
                        storytelling with conversion goals. Clear messaging, strong CTAs,
                        and social proof play a crucial role in building trust and driving
                        bookings.
                    </p>

                    <p className="text-lg text-zinc-600">
                        This project reinforced the importance of guiding users toward one
                        primary action — scheduling an appointment — while maintaining a
                        visually appealing and brand-aligned experience.
                    </p>

                </section>

            </main>

        </div>
    );
}