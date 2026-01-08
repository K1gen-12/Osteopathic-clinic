import { SectionTitle } from "@/components/ui/SectionTitle";


export default function AboutPage() {
    return (
        <div className="py-20 container mx-auto px-4">
            <SectionTitle title="当院について" subtitle="About Us" />

            <div className="max-w-4xl mx-auto">
                <div className="mb-16">
                    <h3 className="text-2xl font-bold text-primary mb-6 text-center">
                        「痛み」の先にある、「あなたらしい生活」のために。
                    </h3>
                    <p className="leading-relaxed mb-6">
                        ひだまり接骨院は、ただ痛みを取り除くだけの場所ではありません。<br />
                        痛みのせいで諦めていた趣味、旅行、スポーツ。<br />
                        それらをもう一度、思いっきり楽しめるようになっていただくことこそが、私たちのゴールです。
                    </p>
                    <p className="leading-relaxed">
                        最新の治療機器と手技を組み合わせ、患者様一人ひとりのライフスタイルに合わせたオーダーメイドの施術プランをご提案します。
                        どんな些細なことでも、お気軽にご相談ください。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="aspect-square bg-gray-200 rounded-lg shadow-md flex items-center justify-center text-gray-400">
                        院内風景写真
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-primary mb-4">清潔で落ち着いた空間</h4>
                        <p className="leading-relaxed text-text-secondary">
                            院内は木目と緑を基調とした、カフェのようなリラックスできる空間づくりを心がけています。
                            待合室にはキッズスペースも完備しており、お子様連れでも安心して通院いただけます。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
