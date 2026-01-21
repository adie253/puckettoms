"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSubmitted(true);
    }

    return (
        <>
            <Section className="bg-slate-50 pt-32 pb-16">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Contact Us</h1>
                    <p className="text-lg text-slate-600">
                        We are here to help. Reach out to schedule an appointment or ask any questions.
                    </p>
                </div>
            </Section>

            <Section>
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Contact Info */}
                    <div>
                        <div className="bg-slate-950 text-slate-50 p-8 md:p-12 rounded-2xl mb-8">
                            <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start">
                                    <div className="p-3 bg-white/10 rounded-lg mr-4 shrink-0">
                                        <MapPin className="text-primary" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-slate-400 mb-1">Our Location</span>
                                        <span className="font-medium text-lg">123 Innovation Drive,<br />Tech City, TC 90210</span>
                                    </div>
                                </li>
                                <li className="flex items-center">
                                    <div className="p-3 bg-white/10 rounded-lg mr-4 shrink-0">
                                        <Mail className="text-primary" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-slate-400 mb-1">Email Us</span>
                                        <a href="mailto:hello@puckettoms.com" className="font-medium text-lg hover:text-primary transition-colors">hello@puckettoms.com</a>
                                    </div>
                                </li>
                                <li className="flex items-center">
                                    <div className="p-3 bg-white/10 rounded-lg mr-4 shrink-0">
                                        <Phone className="text-primary" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-slate-400 mb-1">Call Us</span>
                                        <span className="font-medium text-lg">+1 (555) 123-4567</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-full min-h-[400px]">
                            <div className="aspect-video bg-slate-200 rounded-2xl w-full flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300" />
                                <MapPin className="text-slate-400 w-12 h-12 mb-2 relative z-10" />
                                <div className="z-10 bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-semibold">
                                    Map Placeholder
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-fit">
                        <h3 className="text-2xl font-serif font-bold mb-6">Send us a message</h3>

                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-50 text-green-800 p-8 rounded-xl text-center"
                            >
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 size={32} />
                                </div>
                                <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>Send Another</Button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium">Name</label>
                                        <input
                                            id="name"
                                            required
                                            className="w-full px-4 py-2 rounded-md border border-slate-200 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            className="w-full px-4 py-2 rounded-md border border-slate-200 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                            placeholder="john@company.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="company" className="text-sm font-medium">Company (Optional)</label>
                                    <input
                                        id="company"
                                        className="w-full px-4 py-2 rounded-md border border-slate-200 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                        placeholder="Your Company Ltd"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={4}
                                        className="w-full px-4 py-2 rounded-md border border-slate-200 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                                        placeholder="Tell us about your project..."
                                    />
                                </div>

                                <Button type="submit" size="lg" className="w-full">
                                    Send Message <Send size={16} className="ml-2" />
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </Section>
        </>
    );
}
