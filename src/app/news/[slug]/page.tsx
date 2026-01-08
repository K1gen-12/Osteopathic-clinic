import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { NEWS_LIST } from "@/lib/data";
import { ChevronLeft } from "lucide-react";

// Generate static params for all posts
export async function generateStaticParams() {
    return NEWS_LIST.map((post) => ({
        slug: post.id,
    }));
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = NEWS_LIST.find((p) => p.id === slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="py-20 container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-8 border-b pb-6">
                    <div className="flex items-center gap-3 mb-4">
                        <time className="text-text-secondary">{post.publishedAt.replace(/-/g, ".")}</time>
                        <Badge variant={post.category === "news" ? "news" : "column"}>
                            {post.category === "news" ? "お知らせ" : "コラム"}
                        </Badge>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-text-primary leading-tight">
                        {post.title}
                    </h1>
                </div>

                {/* Content */}
                <div
                    className="prose prose-lg max-w-none text-text-primary mb-12"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Footer */}
                <div className="text-center pt-8 border-t">
                    <Button variant="secondary" className="px-8" asChild>
                        <Link href="/news">
                            <ChevronLeft className="mr-2 h-4 w-4" />
                            お知らせ一覧に戻る
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
