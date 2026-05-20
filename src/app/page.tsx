"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CATEGORY_LABELS,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  type Category,
} from "@/types";
import { questions } from "@/data/questions";
import { getWrongAnswerCount } from "@/lib/storage";

const CATEGORIES: Category[] = [
  "life-planning",
  "risk-management",
  "financial-assets",
  "tax",
  "real-estate",
  "inheritance",
];

export default function HomePage() {
  const [wrongCount, setWrongCount] = useState(0);

  useEffect(() => {
    setWrongCount(getWrongAnswerCount());
  }, []);

  const countByCategory = (category: Category) =>
    questions.filter((q) => q.category === category).length;

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">FP3級 学習アプリ</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-300">ファイナンシャルプランナー3級 試験対策</p>
      </div>

      <Link
        href="/exam"
        className="mb-4 flex items-center justify-between rounded-xl border-2 border-indigo-200 bg-indigo-50 p-4 transition-colors hover:bg-indigo-100"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">📝</span>
          <div>
            <p className="font-bold text-indigo-700">模試を受ける</p>
            <p className="text-sm text-indigo-500">全{questions.length}問・シャッフル出題</p>
          </div>
        </div>
        <span className="text-indigo-500">→</span>
      </Link>

      {wrongCount > 0 && (
        <Link
          href="/review"
          className="mb-6 flex items-center justify-between rounded-xl border-2 border-red-200 bg-red-50 p-4 transition-colors hover:bg-red-100"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">📝</span>
            <div>
              <p className="font-bold text-red-700">間違えた問題に再挑戦</p>
              <p className="text-sm text-red-600">{wrongCount}問の間違いがあります</p>
            </div>
          </div>
          <span className="text-red-500">→</span>
        </Link>
      )}

      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-300">
        カテゴリから学習する
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CATEGORIES.map((category) => {
          const colors = CATEGORY_COLORS[category];
          const count = countByCategory(category);
          return (
            <Link
              key={category}
              href={`/quiz/${category}`}
              className={`group rounded-xl border-2 p-4 transition-all hover:shadow-md ${colors.bg} ${colors.border}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{CATEGORY_ICONS[category]}</span>
                  <div>
                    <p className={`font-bold ${colors.text}`}>
                      {CATEGORY_LABELS[category]}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                      {CATEGORY_DESCRIPTIONS[category]}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${colors.badge}`}
                >
                  {count}問
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="mt-8 text-center text-xs text-gray-400 dark:text-gray-500">
        問題数: 全{questions.length}問
      </p>
    </main>
  );
}
