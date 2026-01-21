import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
    quote: string;
    author: string;
    role: string;
    company: string;
    className?: string;
}

export function TestimonialCard({ quote, author, role, company, className }: TestimonialCardProps) {
    return (
        <div className={cn(
            "flex flex-col p-8 bg-slate-50 rounded-2xl relative",
            className
        )}>
            <Quote className="absolute top-6 right-6 text-primary/20 h-8 w-8" />

            <p className="mb-6 text-slate-700 italic font-serif text-lg leading-relaxed flex-grow">
                &ldquo;{quote}&rdquo;
            </p>
            <div className="mt-auto">
                <p className="font-semibold text-foreground">{author}</p>
                <p className="text-sm text-slate-500">{role}, {company}</p>
            </div>
        </div>
    );
}
