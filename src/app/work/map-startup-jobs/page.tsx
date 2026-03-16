"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const sections = [
    { id: "project-overview", title: "Project Overview" },
    { id: "understanding-the-problem", title: "Understanding the Problem" },
    { id: "final-solution", title: "Final Solution" },
    { id: "reflection-learnings", title: "Reflection & Learnings" },
];

export default function WorkRadiusLandingPage() {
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
            <div className="fixed bottom-6 left-0 right-0 z-50 flex flex-col md:flex-row items-center justify-center gap-3 px-4 md:px-0 pointer-events-none">
                
                {readingTime && (
                    <div className="flex items-center justify-center px-6 py-3 rounded-full border border-white/20 bg-white/40 backdrop-blur-md shadow-sm">
                        <p className="text-sm font-medium text-zinc-800">
                            Estimated Reading Time:{" "}
                            <span className="font-bold">{readingTime}</span>
                        </p>
                    </div>
                )}

                <a
                    href="https://www.workradius.in"
                    target="_blank"
                    className="w-full md:w-auto text-center bg-black text-white px-8 py-3 rounded-full shadow-lg text-sm font-medium hover:scale-105 transition pointer-events-auto"
                >
                    Visit WorkRadius
                </a>

            </div>

            {/* MAIN CONTENT */}

            <main id="main-content" className="w-full px-6 py-24 space-y-40">

                {/* PROJECT OVERVIEW */}

                <section id="project-overview" className="space-y-10">

                    <Image
                        src="/assets/images/workradius/workradius-hero.png"
                        alt="WorkRadius Hero"
                        width={1200}
                        height={700}
                        className="rounded-2xl"
                    />

                    <div>

                        <h1 className="text-5xl primary-font font-medium">
                            WorkRadius – Map-Based Startup Job Finder
                        </h1>

                        <p className="text-zinc-500 mt-2 uppercase tracking-widest text-sm">
                            Waitlist Landing Page Design
                        </p>

                        <p className="text-lg text-zinc-600 mt-6">
                            WorkRadius is a map-based startup job discovery platform that helps
                            job seekers find opportunities close to where they live. Instead of
                            scrolling through endless listings, users can explore startup jobs
                            visually on a map and instantly see which companies are hiring
                            nearby.
                        </p>

                        <p className="text-lg text-zinc-600 mt-4">
                            This waitlist landing page was designed to clearly communicate the
                            product value, build trust with early users, and encourage job
                            seekers to join the early access list.
                        </p>

                    </div>

                    <div className="grid grid-cols-2 gap-8 text-sm">

                        <div>
                            <p className="text-zinc-400 uppercase">Role</p>
                            <p className="font-semibold">Product Designer</p>
                        </div>

                        <div>
                            <p className="text-zinc-400 uppercase">Duration</p>
                            <p className="font-semibold">2 Day Build</p>
                        </div>

                        <div>
                            <p className="text-zinc-400 uppercase">Type</p>
                            <p className="font-semibold">Startup Landing Page</p>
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
                        Most job platforms focus on listing thousands of jobs but ignore one
                        of the biggest problems job seekers face — commute. Many candidates
                        accept interviews only to later discover the office is hours away in
                        peak traffic.
                    </p>

                    <div className="space-y-4 text-zinc-600">

                        <p>• Job portals prioritize quantity of listings instead of relevance.</p>
                        <p>• Users cannot easily filter jobs based on real commute time.</p>
                        <p>• Many listings remain outdated or inactive.</p>
                        <p>• Candidates rarely get direct access to founders or decision makers.</p>

                    </div>

                </section>

                {/* FINAL SOLUTION */}

                <section id="final-solution" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">Final Solution</h2>

                    <Image
                        src="/assets/images/workradius/workradius-full-version.png"
                        alt="WorkRadius Landing Page"
                        width={1200}
                        height={700}
                        className="rounded-xl"
                    />

                    <p className="text-lg text-zinc-600">
                        WorkRadius introduces a map-first approach to job discovery. Instead
                        of browsing long job lists, users can visually explore startup
                        opportunities around them and immediately understand which roles
                        fall within their preferred commute radius.
                    </p>

                    <p className="text-lg text-zinc-600">
                        The landing page focuses on communicating this value quickly through
                        a strong headline, minimal design, and a clear call-to-action for
                        joining the early access waitlist.
                    </p>

                    <p className="text-lg text-zinc-600">
                        Key features such as smart commute filtering, active job listings,
                        and direct founder access help build trust and encourage early
                        adoption.
                    </p>

                </section>

                {/* REFLECTION */}

                <section id="reflection-learnings" className="space-y-8">

                    <h2 className="text-4xl primary-font font-medium">
                        Reflection & Learnings
                    </h2>

                    <p className="text-lg text-zinc-600">
                        This project reinforced how important clarity is in landing page
                        design. Instead of overwhelming users with features, the page
                        focuses on communicating a single strong idea — finding startup jobs
                        close to home.
                    </p>

                    <p className="text-lg text-zinc-600">
                        By combining strong messaging, clear visual hierarchy, and social
                        proof, the landing page guides users toward one action: joining the
                        early access waitlist.
                    </p>

                </section>

            </main>

        </div>
    );
}