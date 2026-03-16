import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import WorkPage from "./work/page";
import MoreWorks from "./more-works/page";
import Tools from "./tools/page";
import Reveal from "@/components/Reveal";
import Footer from "./footer/page";

export default function HomePage() {
    return (
        <main className="pt-24 md:pt-36">
            <Reveal width="100%" className="text-center" delay={0.1}>
                <h4 className="primary-font text-2xl md:text-4xl">Hi, I am Shalini.</h4>
            </Reveal>

            <Reveal width="100%" delay={0.2}>
                <h1 className="text-center primary-font text-4xl md:text-[88px] leading-tight md:leading-[98px] max-w-4xl mx-auto mt-4 md:mt-6 px-4">
                    Designing with purpose. Coding with precision.
                </h1>
            </Reveal>

            <Reveal width="100%" className="text-center" delay={0.3}>
                <p className="text-gray-600 dark:text-gray-400 mt-8 md:mt-12 text-base md:text-lg">
                    Currently shaping 0→1 product experiences at <span className="font-medium text-red-700">Finacial Software and Systems.</span>
                </p>
            </Reveal>

            <Reveal width="100%" className="flex justify-center mt-10 md:mt-16" delay={0.4}>
                <AnimatedShinyText className="text-sm md:text-base">
                    Scroll to view selected work ↓
                </AnimatedShinyText>
            </Reveal>

            <WorkPage />

            <Reveal width="100%">
                <MoreWorks />
            </Reveal>

            <Reveal width="100%">
                <Tools />
            </Reveal>

            {/* <Reveal width="100%">
                <Feedback />
            </Reveal> */}

            <Reveal width="100%">
                <Footer />
            </Reveal>
        </main>
    );
}

