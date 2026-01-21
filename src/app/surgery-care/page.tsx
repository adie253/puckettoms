"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { Clock, HeartPulse, ShieldCheck, CheckCircle2 } from "lucide-react";
import { surgeryData } from "@/lib/data";

export default function SurgeryCarePage() {
    return (
        <>
            <section className="relative py-20 bg-emerald-50/30 flex items-center justify-center">
                <div className="absolute inset-0 z-0 bg-emerald-50/30" />
                <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-6"
                    >
                        Surgery Care Instructions
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 max-w-2xl mx-auto"
                    >
                        {surgeryData.intro}
                    </motion.p>
                </div>
            </section>

            {/* Info Cards */}
            <Section className="bg-white">
                <div className="grid md:grid-cols-3 gap-8">
                    {surgeryData.cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:shadow-lg transition-shadow text-center"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                                {card.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                            <p className="text-slate-600">
                                {card.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* Detailed Instructions */}
            <Section className="bg-slate-50">
                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {surgeryData.sections.map((section, idx) => (
                        <div key={idx}>
                            <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                {idx === 0 ? <Clock className="text-primary" /> : <HeartPulse className="text-primary" />}
                                {section.title}
                            </h2>
                            <ul className="space-y-4">
                                {section.items.map((item, i) => (
                                    <li key={i} className="flex items-start bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                                        <span className="text-slate-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Section>
        </>
    );
}
