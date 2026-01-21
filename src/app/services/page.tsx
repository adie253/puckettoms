"use client";

import { Section } from "@/components/ui/Section";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/lib/data";
import { motion } from "framer-motion";

export default function ServicesPage() {
    return (
        <>
            <Section className="bg-slate-50 pt-32 pb-16">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-6"
                    >
                        Our Services
                    </motion.h1>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        Dr. Puckett treats patients of all ages for oral and maxillofacial surgery needs.
                    </p>
                </div>
            </Section>

            <Section>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ServiceCard {...service} href={`/contact`} />
                        </motion.div>
                    ))}
                </div>
            </Section>
        </>
    );
}
