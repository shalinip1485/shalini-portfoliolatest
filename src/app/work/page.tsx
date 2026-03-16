"use client";

import { MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

interface Project {
    id: number;
    title: string;
    description: string;
    shortDescription?: string;
    metrics: { label: string; value: string }[];
    bgImage: string;
    projectImage?: string;
    containImage?: boolean;
    slug: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: "Zoho Bigin Website Redesign",
        description: "A conversion-focused redesign of the Zoho Bigin landing page aimed at improving product clarity, user engagement, and trial sign-ups. The redesign introduced a clearer value proposition, improved visual hierarchy, optimized CTA placements, and structured sections that guide users smoothly from product discovery to signup.",
        shortDescription: "Redesigned the Zoho Bigin landing page with a conversion-focused layout to improve product clarity and increase trial signups.",
        metrics: [
            { label: "", value: "" },
            { label: "", value: "" }
        ],
        bgImage: "linear-gradient(90deg, rgba(0, 67, 48, 1) 0%, rgba(0, 192, 96, 1) 50%)",
        projectImage: "/assets/images/zoho-bigin-cover.png",
        containImage: true,
        slug: "zoho-bigin-landing-page-redesign"
    },
    {
        id: 2,
        title: "Map-Based Startup Job Finder",
        description: "Discover startup jobs around you with a map-first job hunting experience. Browse nearby opportunities, view verified salaries, and connect directly with founders — all within minutes of your home.",
        shortDescription: "A map-based platform to discover startup jobs near you with verified salaries and direct founder connections.",
        metrics: [
            { label: "Early Waitlist", value: "37+" }
        ],
        bgImage: "linear-gradient(135deg, #1F1F1F 0%, #4B4B4B 50%, #D9D9D9 100%)",
        projectImage: "/assets/images/workradius-cover.png",
        containImage: true,
        slug: "map-startup-jobs"
    },
    {
        id: 3,
        title: "Naturals Landing Page Redesign",
        description: "A conversion-focused redesign of the Naturals salon landing page aimed at increasing appointment bookings. The redesign improves visual hierarchy, strengthens the value proposition, and highlights offers and services to guide users toward scheduling an appointment faster.",
        shortDescription: "Redesigned the Naturals salon landing page to improve UX and increase appointment conversions.",
        metrics: [
            { label: "Project Type", value: "Personal Project" }
        ],
        bgImage: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 40%, #a855f7 70%, #e9d5ff 100%)",
        projectImage: "/assets/images/naturals-cover.png",
        containImage: true,
        slug: "naturals-landing-page-redesign"
    }
];

export default function WorkPage() {
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        let animationFrameId: number;

        const updateScales = () => {
            projects.forEach((_, index) => {
                const card = cardRefs.current[index];
                if (!card) return;

                const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
                if (isMobile) {
                    // On mobile, keep cards at default scale (no zoom effect)
                    card.style.transform = 'scale(1)';
                    card.style.transformOrigin = 'top center';
                    return;
                }

                const cardRect = card.getBoundingClientRect();
                const cardStickyTop = 80 + index * 20;

                // Default scale
                let scale = 1;

                // If card has reached its sticky position, apply static scale
                if (cardRect.top <= cardStickyTop + 1) { // Threshold adjustment
                    // Static scale: first card = 0.90, second = 0.95, third = 1.0
                    scale = 0.90 + (index * 0.05);
                }

                // Apply directly to DOM to avoid re-renders
                card.style.transform = `scale(${scale})`;
                card.style.transformOrigin = 'top center';
            });

            animationFrameId = requestAnimationFrame(updateScales);
        };

        updateScales();

        return () => {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <main className="min-h-screen p-8 pt-24">
            <div className="max-w-7xl mx-auto">
                {projects.map((project, index) => (
                    <div
                        key={project.id}
                        ref={(el) => { cardRefs.current[index] = el; }}
                        className={`mb-8 transition-transform duration-150 ease-out md:sticky ${index === 0 ? "mt-4" : ""}`}
                        style={{
                            top: `${80 + index * 20}px`,
                        }}
                    >
                        <div className="h-auto md:h-[600px] rounded-3xl overflow-hidden relative">
                            <div
                                className="absolute inset-0 hidden md:block"
                                style={{ background: project.bgImage }}
                            />
                            <div className="relative flex flex-col md:flex-row h-full bg-white md:bg-transparent border border-[#eeeeee] md:border-none rounded-3xl">
                                <div className="w-full md:w-1/2 flex flex-col z-10 p-5 md:p-12 order-2 md:order-1">
                                    <h1 className="text-left text-2xl md:text-5xl primary-font font-medium text-black md:text-white">
                                        {project.title}
                                    </h1>
                                    <p className="text-left text-base md:text-lg text-black mt-4 leading-relaxed md:leading-loose md:hidden">
                                        {project.shortDescription ?? project.description}
                                    </p>
                                    <p className="hidden md:block text-left text-base md:text-lg text-white mt-4 leading-relaxed md:leading-loose">
                                        {project.description}
                                    </p>
                                    <div className="mt-4 md:mt-10 hidden md:flex gap-8 md:gap-12">
                                        {project.metrics.map((metric, idx) => (
                                            <div key={idx}>
                                                <p className="text-left text-base md:text-lg text-black md:text-white mt-4">
                                                    {metric.label}
                                                </p>
                                                <h1 className="text-left text-2xl md:text-3xl text-black md:text-white font-semibold mt-2">
                                                    {metric.value}
                                                </h1>
                                            </div>
                                        ))}
                                    </div>
                                    <Link
                                        href={`/work/${project.slug}`}
                                        className="mt-8 md:mt-auto px-5 py-3 rounded-full bg-black md:bg-white text-white md:text-black font-medium w-full md:w-fit flex items-center justify-center md:justify-start gap-2 text-center hover:bg-gray-100 transition-colors"
                                    >
                                        View Case Study <MoveRight />
                                    </Link>
                                </div>
                                <div className="w-full md:w-1/2 relative z-0 h-64 md:h-auto order-1 md:order-2">
                                     {project.projectImage && (
                                        <>
                                            {/* Mobile: light grey full-width container with image inside */}
                                            <div className="block md:hidden h-full bg-[#f5f5f5]">
                                                <div className="relative w-full h-full overflow-hidden">
                                                    <Image
                                                        src={project.projectImage}
                                                        alt={project.title}
                                                        fill
                                                        className={project.containImage ? "object-contain object-center p-4 xl:p-8 rounded-xl" : "object-cover object-top"}
                                                    />
                                                </div>
                                            </div>
                                            {/* Desktop / tablet: original layout */}
                                            <div className={`hidden md:block absolute top-0 bottom-0 right-0 left-0 md:top-12 md:left-12 ${project.containImage ? 'md:right-12 md:bottom-12' : ''}`}>
                                                <Image
                                                    src={project.projectImage}
                                                    alt={project.title}
                                                    fill
                                                    className={project.containImage ? "object-contain object-center rounded-xl" : "object-cover object-top md:object-left-top md:rounded-tl-xl"}
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
