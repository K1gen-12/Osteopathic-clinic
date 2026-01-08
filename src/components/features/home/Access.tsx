import { SectionTitle } from "@/components/ui/SectionTitle";
import { CLINIC_INFO } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Phone, MapPin } from "lucide-react";

export function Access() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <SectionTitle title="アクセス・診療時間" subtitle="Access" />

                <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
                    {/* Map */}
                    <div className="w-full lg:w-1/2 h-[400px] bg-gray-100 rounded-lg overflow-hidden shadow-inner">
                        <iframe
                            src={CLINIC_INFO.mapEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>

                    {/* Info */}
                    <div className="w-full lg:w-1/2">
                        <div className="mb-8">
                            <div className="flex items-start mb-4">
                                <MapPin className="text-primary mr-3 mt-1 flex-shrink-0" />
                                <p className="text-lg font-medium">{CLINIC_INFO.address}</p>
                            </div>
                            <p className="pl-9 text-text-secondary text-sm">※駐車場3台完備 (医院前)</p>
                        </div>

                        <div className="mb-8">
                            <table className="w-full text-center border-collapse">
                                <thead>
                                    <tr className="bg-primary text-white">
                                        <th className="py-3 px-2 border border-primary font-normal">診療時間</th>
                                        <th className="py-3 px-2 border border-primary font-normal">月</th>
                                        <th className="py-3 px-2 border border-primary font-normal">火</th>
                                        <th className="py-3 px-2 border border-primary font-normal">水</th>
                                        <th className="py-3 px-2 border border-primary font-normal">木</th>
                                        <th className="py-3 px-2 border border-primary font-normal">金</th>
                                        <th className="py-3 px-2 border border-primary font-normal">土</th>
                                        <th className="py-3 px-2 border border-primary font-normal">日</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {/* Simplified table for demo, ideally generated from data */}
                                    <tr>
                                        <th className="py-3 border border-gray-200 bg-gray-50">9:00 - 12:30</th>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-gray-300">-</td>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-gray-300">-</td>
                                    </tr>
                                    <tr>
                                        <th className="py-3 border border-gray-200 bg-gray-50">15:00 - 20:00</th>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-gray-300">-</td>
                                        <td className="border border-gray-200 text-primary font-bold">●</td>
                                        <td className="border border-gray-200 text-gray-300">-</td>
                                        <td className="border border-gray-200 text-gray-300">-</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p className="text-right text-xs mt-2 text-text-secondary">※木曜・日曜・祝日は休診です。</p>
                        </div>

                        <div className="bg-primary/5 p-6 rounded-lg text-center border border-primary/20">
                            <p className="text-text-primary mb-4 font-bold">ご予約・お問い合わせはこちら</p>
                            <a href={`tel:${CLINIC_INFO.tel.replace(/-/g, "")}`} className="text-3xl md:text-4xl font-bold text-accent font-sans block mb-4 hover:opacity-80 transition-opacity">
                                <Phone className="inline-block mr-2 w-6 h-6 md:w-8 md:h-8" />
                                {CLINIC_INFO.tel}
                            </a>

                            <Button variant="primary" size="lg" className="w-full md:w-auto">
                                WEB予約はこちら
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
