import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { NEWS_LIST } from "@/lib/data";

export function NewsList() {
    return (
        <div className="space-y-4">
            {NEWS_LIST.map((post) => (
                <Link
                    key={post.id}
                    href={`/news/${post.id}`}
                    className="block bg-white p-6 rounded-lg shadow-sm border border-transparent hover:border-primary hover:shadow-md transition-all group"
                >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="flex items-center gap-3 text-sm">
                            <time className="text-text-secondary">{post.publishedAt.replace(/-/g, ".")}</time>
                            <Badge variant={post.category === "news" ? "news" : "column"}>
                                {post.category === "news" ? "お知らせ" : "コラム"}
                            </Badge>
                        </div>
                        <h3 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors flex-1">
                            {post.title}
                        </h3>
                    </div>
                </Link>
            ))}
        </div>
    );
}
