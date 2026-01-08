export type Post = {
    id: string;
    title: string;
    content: string; // HTML allowed
    category: "news" | "column";
    publishedAt: string;
    thumbnailUrl?: string; // Optional
};

export type MenuItem = {
    name: string;
    price: string;
    description?: string;
};

export type MenuCategory = {
    id: string;
    title: string;
    items: MenuItem[];
};

export const CLINIC_INFO = {
    name: "ひだまり接骨院",
    address: "〒123-4567 東京都〇〇区〇〇町 1-2-3",
    tel: "03-1234-5678",
    hours: [
        { day: "月〜金", time: "9:00 - 12:30 / 15:00 - 20:00" },
        { day: "土", time: "9:00 - 14:00" },
        { day: "日・祝", time: "休診" },
    ],
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.828030380878!2d139.7671248152588!3d35.68123618019432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bfbd89f7f0b%3A0x2781d477c21287c!2sTokyo%20Station!5e0!3m2!1sen!2sjp!4v1624891234567!5m2!1sen!2sjp", // Dummy Tokyo Station
};

export const NEWS_LIST: Post[] = [
    {
        id: "1",
        title: "年末年始の診療について",
        content: "<p>本年の診療は12月29日(月)午前までとなります。年始は1月4日(日)より通常通り診療いたします。</p>",
        category: "news",
        publishedAt: "2025-12-15",
    },
    {
        id: "2",
        title: "【コラム】デスクワークで肩が凝る理由について",
        content: "<p>長時間同じ姿勢でいると、血流が悪くなり筋肉が固まります。1時間に1回は肩を回しましょう。</p>",
        category: "column",
        publishedAt: "2025-11-20",
        thumbnailUrl: "/images/column-shoulder.png",
    },
    {
        id: "3",
        title: "新しい電気治療器を導入しました",
        content: "<p>深層筋まで届く最新の超音波治療器を導入しました。スポーツ外傷などにも効果的です。</p>",
        category: "news",
        publishedAt: "2025-10-01",
    },
];

export const MENU_LIST: MenuCategory[] = [
    {
        id: "insurance",
        title: "保険診療",
        items: [
            { name: "骨折・脱臼・打撲・捻挫・挫傷", price: "保険負担割合による", description: "日常生活やスポーツでの急な痛み。" },
        ],
    },
    {
        id: "self",
        title: "自費診療",
        items: [
            { name: "全身整体コース", price: "4,400円 / 30分", description: "慢性的な肩こり・腰痛を根本からケアします。" },
            { name: "産後骨盤矯正", price: "5,500円 / 40分", description: "産後の歪みを整え、体型戻しをサポート。" },
            { name: "ハイボルト療法", price: "1,100円〜", description: "急性の強い痛みに即効性のある電気治療。" },
        ],
    },
];
