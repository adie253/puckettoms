"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ArrowRight } from "lucide-react";
import { homeData } from "@/lib/data";

export function Hero() {
    return (
        <Section className="min-h-[85vh] flex items-center justify-center relative overflow-hidden pt-32 pb-20">
            {/* Background Decor */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/50 to-white" />

            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                        {homeData.hero.badge}
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-slate-900 mb-6 leading-tight">
                        {homeData.hero.title}
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                        {homeData.hero.description}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/contact">
                            <Button size="lg" className="h-12 px-8 text-base">
                                {homeData.hero.cta} <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="/services">
                            <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                                {homeData.hero.secondaryCta}
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
