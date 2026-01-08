import { SectionTitle } from "@/components/ui/SectionTitle";

const FEATURES = [
    {
        num: "01",
        title: "国家資格保持者による施術",
        description: "解剖学・生理学を熟知した柔道整復師が、安全で効果的な施術を提供します。",
    },
    {
        num: "02",
        title: "平日夜20時まで受付",
        description: "お仕事帰りや部活帰りでも通いやすい診療時間設定です。",
    },
    {
        num: "03",
        title: "丁寧なカウンセリング",
        description: "痛みの原因を突き止めるため、初回は時間をかけてお話を伺います。",
    },
];

export function Features() {
    return (
        <section className="py-20 bg-primary-light/30">
            <div className="container mx-auto px-4">
                <SectionTitle
                    title="当院が選ばれる3つの理由"
                    subtitle="Why Choose Us"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {FEATURES.map((feature, i) => (
                        <div key={i} className="relative bg-white p-8 rounded-lg shadow-sm border-t-4 border-primary">
                            <div className="absolute -top-6 left-6 text-5xl font-bold text-primary/10">
                                {feature.num}
                            </div>
                            <h3 className="text-xl font-bold mb-4 mt-2 text-primary">{feature.title}</h3>
                            <p className="text-text-secondary leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
