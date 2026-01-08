import Link from "next/link";
import { CLINIC_INFO } from "@/lib/data";

export function Footer() {
    return (
        <footer className="bg-[#4A7C59] text-white pt-12 pb-20 md:pb-6">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

                {/* Column 1: Clinic Info */}
                <div>
                    <h3 className="text-xl font-bold mb-4">{CLINIC_INFO.name}</h3>
                    <p className="opacity-90 leading-relaxed mb-4">
                        {CLINIC_INFO.address}<br />
                        Tel: {CLINIC_INFO.tel}
                    </p>
                </div>

                {/* Column 2: Sitemap */}
                <div>
                    <h4 className="font-bold mb-4 border-b border-white/30 pb-2 inline-block">メニュー</h4>
                    <ul className="space-y-2 opacity-90">
                        <li><Link href="/about" className="hover:underline">当院について</Link></li>
                        <li><Link href="/menu" className="hover:underline">施術メニュー・料金</Link></li>
                        <li><Link href="/news" className="hover:underline">お知らせ</Link></li>
                        <li><Link href="/contact" className="hover:underline">お問い合わせ</Link></li>
                    </ul>
                </div>

                {/* Column 3: Hours */}
                <div>
                    <h4 className="font-bold mb-4 border-b border-white/30 pb-2 inline-block">診療時間</h4>
                    <table className="w-full text-sm opacity-90">
                        <tbody>
                            {CLINIC_INFO.hours.map((h) => (
                                <tr key={h.day} className="border-b border-white/10">
                                    <th className="text-left py-2 pr-4 font-normal">{h.day}</th>
                                    <td className="text-right py-2">{h.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="text-center text-xs opacity-60 border-t border-white/20 pt-4">
                &copy; {new Date().getFullYear()} {CLINIC_INFO.name} All Rights Reserved.
            </div>
        </footer>
    );
}
