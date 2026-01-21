import { Linkedin, Twitter, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

interface TeamCardProps {
    name: string;
    role: string;
    bio: string;
    image?: string;
    className?: string;
}

export function TeamCard({ name, role, bio, image, className }: TeamCardProps) {
    return (
        <div className={cn("group text-center", className)}>
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-slate-200 mb-4 relative">
                {image ? (
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-slate-200 group-hover:bg-slate-300 transition-colors">
                        <span className="text-4xl text-slate-300">
                            {name.charAt(0)}
                        </span>
                    </div>
                )}
            </div>

            <h3 className="text-xl font-serif font-bold text-slate-900 mb-1">
                {name}
            </h3>
            <p className="text-primary font-medium mb-3">{role}</p>

            {bio && (
                <p className="text-sm text-slate-600 leading-relaxed">{bio}</p>
            )}
        </div>
    );
}
