import Link from "next/link";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { MENU_LIST } from "@/lib/data";

export function MenuDigest() {
    // Extract a few items for display
    const featuredItems = MENU_LIST.flatMap(cat => cat.items).slice(0, 3); // Just pick first 3 for demo

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <SectionTitle title="施術メニュー" subtitle="Menu / Price" />

                <div className="max-w-3xl mx-auto mb-12">
                    <div className="grid grid-cols-1 gap-4">
                        {featuredItems.map((item, i) => (
                            <div key={i} className="flex justify-between items-center border-b border-dashed border-gray-200 pb-4 mb-4 last:border-0">
                                <div>
                                    <h3 className="font-bold text-lg text-primary">{item.name}</h3>
                                    <p className="text-sm text-text-secondary">{item.description}</p>
                                </div>
                                <div className="font-bold whitespace-nowrap text-lg">
                                    {item.price} <span className="text-xs font-normal">〜</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center">
                    <Button variant="outline" size="lg" asChild>
                        <Link href="/menu">施術メニュー詳細を見る</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
