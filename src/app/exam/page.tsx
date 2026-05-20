"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { questions as allQuestions } from "@/data/questions";
import { CATEGORY_LABELS, CATEGORY_ICONS, type Category } from "@/types";
import { addWrongAnswer, removeWrongAnswer } from "@/lib/storage";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";

const CATEGORIES: Category[] = [
  "life-planning",
  "risk-management",
  "financial-assets",
  "tax",
  "real-estate",
  "inheritance",
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ExamPage() {
  const examQuestions = useMemo(() => shuffle(allQuestions), []);
  const total = examQuestions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(Array(total).fill(null));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const currentQuestion = examQuestions[currentIndex];

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    const updated = [...userAnswers];
    updated[currentIndex] = index;
    setUserAnswers(updated);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= total) {
      // Save wrong answers to storage
      examQuestions.forEach((q, i) => {
        if (userAnswers[i] === q.correctIndex) {
          removeWrongAnswer(q.id);
        } else {
          addWrongAnswer(q.id);
        }
      });
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
    }
  };

  if (finished) {
    const correctCount = examQuestions.filter((q, i) => userAnswers[i] === q.correctIndex).length;
    const percent = Math.round((correctCount / total) * 100);

    const categoryScores = CATEGORIES.map((cat) => {
      const qs = examQuestions.filter((q) => q.category === cat);
      const correct = qs.filter((q, _) => {
        const idx = examQuestions.indexOf(q);
        return userAnswers[idx] === q.correctIndex;
      }).length;
      return { cat, correct, total: qs.length };
    });

    const wrongQuestions = examQuestions.filter((q, i) => userAnswers[i] !== q.correctIndex);

    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm text-center mb-6">
          <div className="text-5xl mb-3">
            {percent >= 80 ? "🎉" : percent >= 60 ? "😊" : "📚"}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">模試終了！</h2>
          <div className="text-5xl font-bold text-gray-900 mb-1 mt-3">
            {correctCount} <span className="text-2xl text-gray-400">/ {total}</span>
          </div>
          <p className="text-gray-500 text-sm mb-5">正解率 {percent}%</p>

          <div className="text-left border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold text-gray-500 mb-3">カテゴリ別スコア</p>
            <div className="space-y-2">
              {categoryScores.map(({ cat, correct, total: t }) => (
                <div key={cat} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">
                    {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
                  </span>
                  <span className={`font-semibold ${correct === t ? "text-green-600" : correct / t >= 0.6 ? "text-blue-600" : "text-red-600"}`}>
                    {correct} / {t}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {wrongQuestions.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
              間違えた問題 ({wrongQuestions.length}問)
            </h3>
            <div className="space-y-3">
              {wrongQuestions.map((q) => {
                const answerIdx = userAnswers[examQuestions.indexOf(q)];
                return (
                  <div key={q.id} className="rounded-xl border border-red-200 bg-red-50 p-4">
                    <p className="text-sm font-medium text-gray-800 mb-2">{q.question}</p>
                    <p className="text-xs text-red-600 mb-1">
                      あなたの回答: {answerIdx !== null ? ["A", "B", "C", "D"][answerIdx] : "-"}（{answerIdx !== null ? q.options[answerIdx] : "-"}）
                    </p>
                    <p className="text-xs text-green-700 mb-2">
                      正解: {["A", "B", "C", "D"][q.correctIndex]}（{q.options[q.correctIndex]}）
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed border-t border-red-100 pt-2">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            onClick={() => {
              setCurrentIndex(0);
              setUserAnswers(Array(total).fill(null));
              setSelectedIndex(null);
              setFinished(false);
            }}
            className="rounded-xl bg-indigo-600 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            もう一度模試を受ける
          </button>
          {wrongQuestions.length > 0 && (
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
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
          ← ホーム
        </Link>
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          📝 模試モード
        </span>
      </div>

      <div className="mb-4">
        <ProgressBar current={currentIndex + 1} total={total} />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs text-gray-400 dark:text-gray-500">
          問題 {currentIndex + 1} / {total}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          {CATEGORY_ICONS[currentQuestion.category]} {CATEGORY_LABELS[currentQuestion.category]}
        </p>
      </div>

      <QuizQuestion
        question={currentQuestion}
        selectedIndex={selectedIndex}
        onSelect={handleSelect}
        showFeedback={false}
      />

      {selectedIndex !== null && (
        <button
          onClick={handleNext}
          className="mt-4 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition-opacity hover:opacity-90"
        >
          {currentIndex + 1 >= total ? "結果を見る" : "次の問題"}
        </button>
      )}
    </main>
  );
}
