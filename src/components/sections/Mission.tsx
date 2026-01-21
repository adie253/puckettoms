"use client";

import { Section } from "@/components/ui/Section";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { homeData } from "@/lib/data";

export function Mission() {
    return (
        <Section className="bg-white">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-slate-900">
                        {homeData.welcome.title}
                    </h2>
                    {homeData.welcome.description.map((desc, i) => (
                        <p key={i} className="text-lg text-slate-600 mb-6 leading-relaxed">
                            {desc}
                        </p>
                    ))}
                    <ul className="space-y-4">
                        {homeData.welcome.features.map((item, i) => (
                            <li key={i} className="flex items-center gap-3">
                                <CheckCircle2 className="text-primary h-6 w-6" />
                                <span className="text-slate-700">{item}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-200"
                >
                    {/* Doctor Image Placeholder */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-400">
                        <span className="text-lg font-medium">Doctor Image Placeholder</span>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
