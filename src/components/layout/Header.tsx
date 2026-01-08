"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Menu, X, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "ホーム", href: "/" },
    { label: "当院について", href: "/about" },
    { label: "施術メニュー", href: "/menu" },
    { label: "お知らせ", href: "/news" },
    { label: "アクセス・お問い合わせ", href: "/contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
            <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-bold text-xl md:text-2xl text-primary tracking-wide">
                    {CLINIC_INFO.name}
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium hover:text-accent transition-colors",
                                pathname === item.href ? "text-accent border-b-2 border-accent" : "text-text-primary"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Button variant="primary" size="md" asChild>
                        <a href={`tel:${CLINIC_INFO.tel.replace(/-/g, "")}`}>
                            <Phone className="w-4 h-4 mr-2" />
                            {CLINIC_INFO.tel}
                        </a>
                    </Button>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-primary"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-t p-4 flex flex-col gap-4 shadow-lg min-h-screen">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "p-4 border-b border-secondary text-lg font-medium",
                                pathname === item.href ? "text-accent bg-background-secondary" : "text-text-primary"
                            )}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <div className="mt-4 flex flex-col gap-3">
                        <Button variant="outline" className="w-full justify-center" asChild>
                            <a href={`tel:${CLINIC_INFO.tel.replace(/-/g, "")}`}>
                                電話をかける
                            </a>
                        </Button>
                        <Button variant="primary" className="w-full justify-center">Web予約</Button>
                    </div>
                </div>
            )}
        </header>
    );
}
