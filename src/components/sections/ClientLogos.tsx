"use client";

import { Section } from "@/components/ui/Section";

const logos = [
    "Acme Corp", "GlobalTech", "Nebula", "Trio", "FoxRun", "Circle"
];

export function ClientLogos() {
    return (
        <Section className="py-8 md:py-12 border-y border-slate-100">
            <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">Trusted by industry leaders</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {logos.map((logo, i) => (
                    <div key={i} className="text-2xl font-bold font-serif text-slate-800 cursor-default">
                        {logo}
                    </div>
                ))}
            </div>
        </Section>
    );
}
