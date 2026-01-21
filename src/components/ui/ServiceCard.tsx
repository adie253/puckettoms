import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    href: string;
    className?: string;
}

export function ServiceCard({ icon, title, description, href, className }: ServiceCardProps) {
    return (
        <Link
            href={href}
            className={cn(
                "group relative flex flex-col p-8 bg-white border border-slate-200 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
                className
            )}
        >
            <div className="mb-6 p-4 bg-primary/10 rounded-xl w-fit text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {icon}
            </div>

            <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">
                {title}
            </h3>

            <p className="mb-6 text-slate-600 flex-grow leading-relaxed">
                {description}
            </p>
            <div className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors mt-auto">
                Learn more <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
            </div>
        </Link>
    );
}
