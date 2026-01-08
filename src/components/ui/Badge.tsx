import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "news" | "column" | "default";
    className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold",
                {
                    "bg-gray-100 text-gray-800": variant === "default",
                    "bg-blue-100 text-blue-800": variant === "news",
                    "bg-orange-100 text-orange-800": variant === "column",
                },
                className
            )}
        >
            {children}
        </span>
    );
}
