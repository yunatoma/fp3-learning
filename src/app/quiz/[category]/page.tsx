"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  type Category,
} from "@/types";
import { getQuestionsByCategory } from "@/data/questions";
import { addWrongAnswer, removeWrongAnswer } from "@/lib/storage";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";

const VALID_CATEGORIES: Category[] = [
  "life-planning",
  "risk-management",
  "financial-assets",
  "tax",
  "real-estate",
  "inheritance",
];

export default function QuizPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);

  if (!VALID_CATEGORIES.includes(category as Category)) {
    notFound();
  }

  const cat = category as Category;
  const allQuestions = getQuestionsByCategory(cat);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const currentQuestion = allQuestions[currentIndex];
  const colors = CATEGORY_COLORS[cat];

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      removeWrongAnswer(currentQuestion.id);
    } else {
      addWrongAnswer(currentQuestion.id);
      setWrongIds((ids) => [...new Set([...ids, currentQuestion.id])]);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= allQuestions.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
    }
  };

  if (allQuestions.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8 text-center">
        <p className="text-gray-500">このカテゴリの問題はまだありません。</p>
        <Link href="/" className="mt-4 inline-block text-blue-600 hover:underline">
          ホームに戻る
        </Link>
      </main>
    );
  }

  if (finished) {
    const total = allQuestions.length;
    const percent = Math.round((correctCount / total) * 100);
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm text-center">
          <div className="text-5xl mb-4">
            {percent >= 80 ? "🎉" : percent >= 60 ? "😊" : "📚"}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">クイズ終了！</h2>
          <p className={`text-sm font-medium mb-4 ${colors.text}`}>
            {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
          </p>
          <div className="text-5xl font-bold text-gray-900 mb-1">
            {correctCount} <span className="text-2xl text-gray-400">/ {total}</span>
          </div>
          <p className="text-gray-500 text-sm mb-6">正解率 {percent}%</p>

          {wrongIds.length > 0 && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-100 p-3 text-sm text-red-600">
              {wrongIds.length}問を間違えました。復習ページで再挑戦できます。
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setSelectedIndex(null);
                setFinished(false);
                setCorrectCount(0);
                setWrongIds([]);
              }}
              className={`rounded-xl py-3 font-semibold text-white transition-opacity hover:opacity-90 ${
                cat === "life-planning"
                  ? "bg-blue-500"
                  : cat === "risk-management"
                  ? "bg-green-500"
                  : cat === "financial-assets"
                  ? "bg-yellow-500"
                  : cat === "tax"
                  ? "bg-red-500"
                  : cat === "real-estate"
                  ? "bg-purple-500"
                  : "bg-orange-500"
              }`}
            >
              もう一度挑戦
            </button>
            {wrongIds.length > 0 && (
              <Link
                href="/review"
                className="rounded-xl border-2 border-red-200 py-3 font-semibold text-red-600 text-center transition-colors hover:bg-red-50"
              >
                間違えた問題を復習する
              </Link>
            )}
            <Link
              href="/"
              className="rounded-xl border-2 border-gray-200 py-3 font-semibold text-gray-600 text-center transition-colors hover:bg-gray-50"
            >
              ホームに戻る
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
          ← ホーム
        </Link>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors.badge}`}>
          {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
        </span>
      </div>

      <div className="mb-4">
        <ProgressBar current={currentIndex + 1} total={allQuestions.length} />
      </div>

      <p className="mb-4 text-xs text-gray-400 text-right">
        問題 {currentIndex + 1} / {allQuestions.length}
      </p>

      <QuizQuestion
        question={currentQuestion}
        selectedIndex={selectedIndex}
        onSelect={handleSelect}
      />

      {selectedIndex !== null && (
        <button
          onClick={handleNext}
          className="mt-4 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition-opacity hover:opacity-90"
        >
          {currentIndex + 1 >= allQuestions.length ? "結果を見る" : "次の問題"}
        </button>
      )}
    </main>
  );
}
