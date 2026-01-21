"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { homeData, siteConfig } from "@/lib/data";

export function AcceptedInsurance() {
    return (
        <Section className="bg-slate-50">
            <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-3xl font-serif font-bold mb-12">Accepted Insurance</h2>
                <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                    {homeData.acceptedInsurance.map((name, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white px-6 py-3 rounded-lg shadow-sm border border-slate-200 text-slate-700 font-medium cursor-default hover:border-primary/50 hover:text-primary transition-colors"
                        >
                            {name}
                        </motion.div>
                    ))}
                </div>
                <p className="mt-12 text-slate-500">
                    Call us at <span className="font-bold text-primary">{siteConfig.phone}</span> to verify your specific coverage.
                </p>
            </div>
        </Section>
    );
}
