import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <div className="h-[60vh] flex flex-col items-center justify-center p-4 text-center">
            <h2 className="text-4xl font-bold mb-4 font-serif text-primary">404</h2>
            <p className="mb-8 text-text-secondary">お探しのページは見つかりませんでした。</p>
            <Button variant="primary" asChild>
                <Link href="/">トップページへ戻る</Link>
            </Button>
        </div>
    );
}
