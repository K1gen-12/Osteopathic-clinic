

export function Greeting() {
    return (
        <section className="py-20 bg-[#F2EFE9]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
                    {/* Director Image */}
                    <div className="w-full md:w-1/2">
                        <div className="aspect-[3/4] bg-gray-300 rounded-lg shadow-lg relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                                院長写真
                            </div>
                        </div>
                    </div>

                    {/* Message */}
                    <div className="w-full md:w-1/2">
                        <span className="text-accent font-serif italic block mb-2">Director Profile</span>
                        <h2 className="text-3xl font-bold text-primary mb-6">
                            痛みのない生活を<br />
                            一緒に取り戻しましょう
                        </h2>
                        <p className="leading-relaxed text-text-primary mb-6">
                            はじめまして、院長の山田太郎です。<br />
                            私は学生時代の自身の怪我の経験から、この道を志しました。<br /><br />
                            当院では、「痛みを取る」だけでなく、「痛みの出ない体を作る」ことを目標にしています。
                            患者様一人ひとりのお話に耳を傾け、最適な治療プランをご提案いたします。
                        </p>
                        <div className="border-l-4 border-primary pl-4">
                            <p className="font-bold mb-1">院長 山田 太郎</p>
                            <p className="text-sm text-text-secondary">柔道整復師 (国家資格)</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
