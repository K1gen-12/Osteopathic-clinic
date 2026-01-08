import { SectionTitle } from "@/components/ui/SectionTitle";
import { NewsList } from "@/components/features/news/NewsList";

export default function NewsPage() {
    return (
        <div className="py-20 container mx-auto px-4">
            <SectionTitle title="お知らせ" subtitle="News" />
            <div className="max-w-4xl mx-auto">
                <NewsList />
            </div>
        </div>
    );
}
