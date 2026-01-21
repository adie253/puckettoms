"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { aboutData } from "@/lib/data";

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative py-20 bg-emerald-50/30 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0 bg-emerald-50/30" />
                <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-6"
                    >
                        About Our Practice
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 max-w-2xl mx-auto"
                    >
                        Providing exceptional oral surgical care to the Jacksonville community with compassion and expertise.
                    </motion.p>
                </div>
            </section>

            {/* Doctor Bio Section */}
            <Section className="bg-white">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl bg-slate-200"
                    >
                        {/* Placeholder for Doctor Image */}
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                            <span className="text-lg">Doctor Photo Placeholder</span>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                            Meet the Doctor
                        </div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-foreground">
                            {aboutData.bio.title}
                        </h2>
                        {aboutData.bio.paragraphs.map((para, index) => (
                            <p key={index} className="text-lg text-slate-600 mb-6 leading-relaxed">
                                {para}
                            </p>
                        ))}

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            {aboutData.bio.specializations.map((spec, index) => (
                                <div key={index} className="flex items-center gap-2 text-slate-700 font-medium">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    {spec}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Timeline/History */}
            <Section className="bg-slate-50">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-foreground">Education & Service</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        A timeline of Dr. Puckett&apos;s journey and dedication to the field.
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    {aboutData.timeline.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col md:flex-row gap-6 pb-12 border-l-2 border-slate-200 pl-8 relative last:border-l-0 last:pb-0"
                        >
                            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white" />
                            <div className="md:w-1/4">
                                <span className="text-lg font-bold text-primary">{item.year}</span>
                            </div>
                            <div className="md:w-3/4">
                                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                                <p className="text-slate-600">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* Practice Info */}
            <Section className="bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 text-foreground">
                        {aboutData.practice.title}
                    </h2>
                    {aboutData.practice.paragraphs.map((para, index) => (
                        <p key={index} className="text-lg text-slate-600 mb-6 leading-relaxed">
                            {para}
                        </p>
                    ))}
                    <p className="text-xl font-bold text-primary mt-8">
                        {aboutData.practice.locationName}
                    </p>
                </div>
            </Section>
        </>
    );
}
