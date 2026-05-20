export type Category =
  | "life-planning"
  | "risk-management"
  | "financial-assets"
  | "tax"
  | "real-estate"
  | "inheritance";

export interface Question {
  id: string;
  category: Category;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  "life-planning": "ライフプランニング",
  "risk-management": "リスク管理",
  "financial-assets": "金融資産運用",
  tax: "タックスプランニング",
  "real-estate": "不動産",
  inheritance: "相続・事業承継",
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  "life-planning": "年金・社会保険・キャッシュフロー",
  "risk-management": "生命保険・損害保険",
  "financial-assets": "株式・債券・投資信託・NISA",
  tax: "所得税・住民税・各種控除",
  "real-estate": "不動産取引・税金・法律",
  inheritance: "相続税・贈与税・遺言",
};

export const CATEGORY_COLORS: Record<Category, { bg: string; text: string; border: string; badge: string }> = {
  "life-planning": {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  "risk-management": {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    badge: "bg-green-100 text-green-700",
  },
  "financial-assets": {
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    border: "border-yellow-200",
    badge: "bg-yellow-100 text-yellow-700",
  },
  tax: {
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    badge: "bg-red-100 text-red-700",
  },
  "real-estate": {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
  inheritance: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    border: "border-orange-200",
    badge: "bg-orange-100 text-orange-700",
  },
};

export const CATEGORY_ICONS: Record<Category, string> = {
  "life-planning": "📋",
  "risk-management": "🛡️",
  "financial-assets": "📈",
  tax: "💰",
  "real-estate": "🏠",
  inheritance: "📜",
};
