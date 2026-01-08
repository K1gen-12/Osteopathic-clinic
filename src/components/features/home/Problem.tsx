import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { CheckCircle2 } from "lucide-react";

const PROBLEMS = [
    "長年の肩こり・腰痛で悩んでいる",
    "産後の骨盤の開きが気になる",
    "交通事故の痛みが取れない",
    "姿勢が悪く、疲れやすい",
];

export function Problem() {
    return (
        <section className="py-20 bg-background-base">
            <div className="container mx-auto px-4">
                <SectionTitle
                    title="こんなお悩みありませんか？"
                    subtitle="Symptoms"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PROBLEMS.map((problem, i) => (
                        <Card key={i} className="flex flex-col items-center text-center p-8 border-none shadow-md bg-white">
                            <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center mb-4 text-primary">
                                <CheckCircle2 size={24} />
                            </div>
                            <p className="font-bold text-lg text-text-primary">{problem}</p>
                        </Card>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-lg text-text-secondary">
                        その辛い症状、当院にお任せください。<br />
                        一人ひとりに合わせたオーダーメイド施術で解決します。
                    </p>
                </div>
            </div>
        </section>
    );
}
