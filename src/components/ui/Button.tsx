"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "line";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, asChild = false, children, ...props }, ref) => {

        // Classes logic
        const classes = cn(
            // Base styles
            "inline-flex items-center justify-center rounded-full font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95",
            // Variants
            {
                "bg-accent text-white hover:bg-[#C07536] shadow-lg hover:shadow-xl hover:-translate-y-0.5": variant === "primary",
                "bg-primary text-white hover:bg-primary-hover shadow-md hover:shadow-lg": variant === "secondary",
                "border-2 border-primary text-primary hover:bg-primary-light": variant === "outline",
                "hover:bg-slate-100 text-text-primary": variant === "ghost",
                "bg-[#06C755] text-white hover:opacity-90 shadow-md": variant === "line",
            },
            // Sizes
            {
                "h-9 px-4 text-xs": size === "sm",
                "h-12 px-6 text-sm md:text-base": size === "md",
                "h-14 px-8 text-lg": size === "lg",
                "h-10 w-10 p-0": size === "icon",
            },
            className
        );

        if (asChild) {
            return (
                <Slot ref={ref} className={classes} {...props}>
                    {children}
                </Slot>
            );
        }

        return (
            <button
                ref={ref}
                className={classes}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };
