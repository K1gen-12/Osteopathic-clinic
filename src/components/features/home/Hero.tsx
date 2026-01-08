import { Button } from "@/components/ui/Button";
import { CLINIC_INFO } from "@/lib/data";

export function Hero() {
    return (
        <section className="relative h-[600px] flex items-center justify-center bg-[#E6F2EB] overflow-hidden">
            {/* Background Image Placeholder */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-multiply"
                style={{ backgroundImage: "url('/images/hero-bg.png')" }} // Placeholder
            />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#2d4a36] mb-6 leading-tight tracking-wide">
                    その痛み、<br className="md:hidden" />諦めないでください。
                </h1>
                <p className="text-lg md:text-xl text-text-primary mb-10 max-w-2xl mx-auto font-medium">
                    当院は、痛みの根本改善を目指す<br />
                    あなたのための「かかりつけ接骨院」です。
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="primary" size="lg" className="shadow-xl" asChild>
                        <a href={`tel:${CLINIC_INFO.tel.replace(/-/g, "")}`}>
                            まずは電話で相談する
                        </a>
                    </Button>
                    <Button variant="outline" size="lg" className="bg-white/80 backdrop-blur">
                        当院について詳しく
                    </Button>
                </div>
            </div>

            {/* Decorative Wave Bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent opacity-50"></div>
        </section>
    );
}
