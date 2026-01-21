"use client";

import { Section } from "@/components/ui/Section";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { motion } from "framer-motion";
import { services } from "@/lib/data";

export function ServicesPreview() {
    // Filter for key services to show on home page or show first 6
    const previewServices = services.slice(0, 6);

    return (
        <Section>
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-slate-900">
                    Comprehensive Care
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    We offer a full range of oral surgery services to meet your needs.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {previewServices.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <ServiceCard {...service} href={`/services`} />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
