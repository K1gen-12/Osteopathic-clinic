import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

export function Card({ className, hoverEffect = true, children, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "bg-white rounded-lg p-6 border border-secondary shadow-sm transition-all duration-300",
                hoverEffect && "hover:-translate-y-1 hover:shadow-md hover:border-primary",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
