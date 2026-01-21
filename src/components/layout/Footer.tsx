"use client";

import Link from "next/link";
import { Facebook, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, navigation } from "@/lib/data";

export function Footer() {
    return (
        <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">

                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif font-bold text-slate-900">{siteConfig.name}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            {siteConfig.address.line1}<br />
                            {siteConfig.address.line2}
                        </p>
                        <p className="text-slate-900 font-bold">{siteConfig.phone}</p>
                        <div className="flex space-x-4 pt-2">
                            <SocialLink href={siteConfig.socials.facebook} icon={<Facebook size={20} />} className="text-slate-500 hover:text-primary" />
                            <SocialLink href={siteConfig.socials.map} icon={<MapPin size={20} />} className="text-slate-500 hover:text-primary" />
                        </div>
                    </div>

                    {/* Patient Info */}
                    <div>
                        <h4 className="text-slate-900 font-semibold mb-4">Patient Info</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            {navigation.footer.patientInfo.map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="hover:text-primary transition-colors">{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-slate-900 font-semibold mb-4">Practice</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            {navigation.footer.practice.map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="hover:text-primary transition-colors">{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-slate-900 font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li>{siteConfig.email}</li>
                            <li>{siteConfig.phone}</li>
                            <li>
                                {siteConfig.address.line1}<br />
                                {siteConfig.address.line2}
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>&copy; 2018 {siteConfig.brandName}. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-secondary transition-colors">Privacy Statement</a>
                        <a href="#" className="hover:text-secondary transition-colors">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon, className }: { href: string; icon: React.ReactNode; className?: string }) {
    return (
        <a
            href={href}
            className={cn("bg-slate-100 p-2 rounded-full transition-colors", className)}
        >
            {icon}
        </a>
    );
}
