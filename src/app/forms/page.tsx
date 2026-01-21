"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { FileText, Download, Printer } from "lucide-react";
import { formsData } from "@/lib/data";

export default function FormsPage() {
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
                        Patient Forms
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 max-w-2xl mx-auto"
                    >
                        Save time at your appointment by filling out these forms in advance.
                    </motion.p>
                </div>
            </section>

            <Section className="bg-white">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 mb-12 text-center">
                        <Printer className="w-12 h-12 text-primary mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-4">Instructions</h2>
                        <p className="text-slate-600 mb-6">
                            Please download, print, and complete the following forms. Bring them with you to your appointment
                            along with your insurance card and photo ID.
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {formsData.map((form, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center justify-between p-6 bg-white border border-slate-200 rounded-lg hover:border-primary/50 hover:shadow-md transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-slate-100 rounded-lg text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900">{form.name}</h3>
                                        <span className="text-sm text-slate-500">{form.size} • PDF</span>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm" className="gap-2">
                                    <Download className="w-4 h-4" /> Download
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>
        </>
    );
}
