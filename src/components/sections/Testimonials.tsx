"use client";

import { Section } from "@/components/ui/Section";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { motion } from "framer-motion";
import { homeData } from "@/lib/data";

export function Testimonials() {
    return (
        <Section className="bg-slate-50">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-slate-900">What Our Patients Say</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Read about the experiences of our patients and how we&apos;ve helped them restore their smiles and confidence.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {homeData.testimonials.map((testimonial, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <TestimonialCard {...testimonial} />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
