import { SectionTitle } from "@/components/ui/SectionTitle";
import { Access } from "@/components/features/home/Access";

export default function ContactPage() {
    return (
        <div className="pt-20">
            <div className="container mx-auto px-4 mb-20">
                <SectionTitle title="お問い合わせ" subtitle="Contact" />
                <div className="max-w-2xl mx-auto text-center">
                    <p className="mb-8 leading-relaxed">
                        ご予約・ご相談はお電話にて承っております。<br />
                        また、公式LINEからもご予約可能です。お気軽にご連絡ください。
                    </p>
                </div>
            </div>

            {/* Reuse Access Section which includes Map and Phone info */}
            <Access />
        </div>
    );
}
