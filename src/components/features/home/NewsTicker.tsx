import Link from "next/link";
import { Bell } from "lucide-react";
import { NEWS_LIST } from "@/lib/data";

export function NewsTicker() {
    const latestNews = NEWS_LIST[0];

    return (
        <div className="bg-primary text-white py-3">
            <div className="container mx-auto px-4 flex items-center justify-center md:justify-start">
                <Bell className="w-4 h-4 mr-3 animate-pulse" />
                <Link href={`/news/${latestNews.id}`} className="text-sm font-medium hover:underline truncate">
                    <span className="bg-white/20 px-2 py-0.5 rounded text-xs mr-2">{latestNews.publishedAt.replace(/-/g, ".")}</span>
                    {latestNews.title}
                </Link>
            </div>
        </div>
    );
}
