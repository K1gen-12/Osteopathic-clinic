import { SectionTitle } from "@/components/ui/SectionTitle";
import { MENU_LIST } from "@/lib/data";

export default function MenuPage() {
    return (
        <div className="py-20 container mx-auto px-4">
            <SectionTitle title="施術メニュー・料金" subtitle="Menu & Price" />

            <div className="max-w-3xl mx-auto space-y-16">
                {MENU_LIST.map((category) => (
                    <section key={category.id}>
                        <h3 className="text-2xl font-bold text-primary border-l-4 border-accent pl-4 mb-8">
                            {category.title}
                        </h3>
                        <div className="space-y-6">
                            {category.items.map((item, i) => (
                                <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-secondary">
                                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 mb-2">
                                        <h4 className="text-lg font-bold text-text-primary">{item.name}</h4>
                                        <span className="text-xl font-bold text-accent">{item.price}</span>
                                    </div>
                                    {item.description && (
                                        <p className="text-sm text-text-secondary">{item.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                ))}

                <div className="bg-gray-50 p-6 rounded-lg text-sm text-text-secondary">
                    <p className="mb-2">※料金はすべて税込価格です。</p>
                    <p>※施術内容は患者様の症状により異なります。</p>
                </div>
            </div>
        </div>
    );
}
