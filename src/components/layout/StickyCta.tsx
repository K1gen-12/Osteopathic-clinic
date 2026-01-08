import { Button } from "@/components/ui/Button";
import { CLINIC_INFO } from "@/lib/data";
import { Phone, CalendarCheck } from "lucide-react";

export function StickyCta() {
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-[0_-2px_10px_rgba(0,0,0,0.1)] p-3 z-50 flex gap-3">
            <Button variant="line" className="flex-1 text-sm h-12" asChild>
                <a href={`tel:${CLINIC_INFO.tel.replace(/-/g, "")}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    電話予約
                </a>
            </Button>
            <Button variant="primary" className="flex-1 text-sm h-12">
                <CalendarCheck className="w-4 h-4 mr-2" />
                WEB予約
            </Button>
        </div>
    );
}
