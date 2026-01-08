import { cn } from "@/lib/utils";

interface SectionTitleProps {
    title: string;
    subtitle: string;
    className?: string;
    align?: "center" | "left";
}

export function SectionTitle({ title, subtitle, className, align = "center" }: SectionTitleProps) {
    return (
        <div className={cn("flex flex-col mb-12", align === "center" ? "items-center text-center" : "items-start text-left", className)}>
            <span className="text-accent text-lg font-serif italic mb-2 tracking-wider">{subtitle}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary relative inline-block">
                {title}
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-accent/30 rounded-full" />
            </h2>
        </div>
    );
}
