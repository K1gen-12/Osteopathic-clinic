import { SectionTitle } from "@/components/ui/SectionTitle";

const STEPS = [
    { step: 1, title: "受付", text: "問診票に現在の症状をご記入いただきます。" },
    { step: 2, title: "問診・検査", text: "詳しくお話を伺い、痛みの原因を検査します。" },
    { step: 3, title: "施術", text: "お一人お一人に合わせた手技・電気療法を行います。" },
    { step: 4, title: "説明・計画", text: "現在の状態と今後の治療計画をご説明します。" },
];

export function Flow() {
    return (
        <section className="py-20 bg-background-base">
            <div className="container mx-auto px-4">
                <SectionTitle title="施術の流れ" subtitle="Flow" />

                <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-primary/20 -z-10" />

                    {STEPS.map((s, i) => (
                        <div key={i} className="flex flex-col items-center text-center w-full md:w-1/4 bg-white md:bg-transparent p-6 md:p-0 rounded-lg shadow-sm md:shadow-none">
                            <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-4 shadow-md border-4 border-white">
                                {s.step}
                            </div>
                            <h3 className="text-lg font-bold text-primary mb-2">{s.title}</h3>
                            <p className="text-text-secondary text-sm">{s.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
