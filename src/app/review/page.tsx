"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getWrongAnswerIds, removeWrongAnswer, clearWrongAnswers } from "@/lib/storage";
import { getQuestionsByIds } from "@/data/questions";
import { CATEGORY_LABELS, CATEGORY_COLORS, CATEGORY_ICONS } from "@/types";
import type { Question } from "@/types";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";

export default function ReviewPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [remainingWrongIds, setRemainingWrongIds] = useState<string[]>([]);

  useEffect(() => {
    const ids = getWrongAnswerIds();
    const qs = getQuestionsByIds(ids);
    setQuestions(qs);
    setRemainingWrongIds([...ids]);
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  if (questions.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8 text-center">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <p className="text-4xl mb-4">🎉</p>
          <p className="text-lg font-bold text-gray-800 mb-2">
            間違えた問題はありません！
          </p>
          <p className="text-sm text-gray-500 mb-6">
            各カテゴリの問題に挑戦してみましょう。
          </p>
          <Link
            href="/"
            className="inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            ホームに戻る
          </Link>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentIndex];
  const colors = CATEGORY_COLORS[currentQuestion.category];

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      removeWrongAnswer(currentQuestion.id);
      setRemainingWrongIds((ids) => ids.filter((id) => id !== currentQuestion.id));
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
    }
  };

  if (finished) {
    const total = questions.length;
    const percent = Math.round((correctCount / total) * 100);
    const stillWrong = total - correctCount;
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm text-center">
          <div className="text-5xl mb-4">
            {percent === 100 ? "🎉" : percent >= 60 ? "😊" : "📚"}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">復習完了！</h2>
          <div className="text-5xl font-bold text-gray-900 mb-1 mt-3">
            {correctCount} <span className="text-2xl text-gray-400">/ {total}</span>
          </div>
          <p className="text-gray-500 text-sm mb-6">正解率 {percent}%</p>

          {stillWrong > 0 && (
            <div className="mb-4 rounded-lg bg-orange-50 border border-orange-100 p-3 text-sm text-orange-600">
              まだ{stillWrong}問の間違いがあります。
            </div>
          )}

          {percent === 100 && (
            <div className="mb-4 rounded-lg bg-green-50 border border-green-100 p-3 text-sm text-green-600">
              全問正解！間違いリストがクリアされました。
            </div>
          )}

          <div className="flex flex-col gap-3">
            {stillWrong > 0 && (
              <button
                onClick={() => {
                  const newIds = getWrongAnswerIds();
                  const newQs = getQuestionsByIds(newIds);
                  setQuestions(newQs);
                  setCurrentIndex(0);
                  setSelectedIndex(null);
                  setFinished(false);
                  setCorrectCount(0);
                  setRemainingWrongIds([...newIds]);
                }}
                className="rounded-xl bg-red-500 py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                もう一度復習する
              </button>
            )}
            <button
              onClick={() => {
                clearWrongAnswers();
                window.location.href = "/";
              }}
              className="rounded-xl border-2 border-gray-200 py-3 font-semibold text-gray-600 transition-colors hover:bg-gray-50"
            >
              間違いリストをクリアしてホームへ
            </button>
            <Link
              href="/"
              className="rounded-xl border-2 border-blue-200 py-3 font-semibold text-blue-600 text-center transition-colors hover:bg-blue-50"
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
        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
          📝 復習モード
        </span>
      </div>

      <div className="mb-4">
        <ProgressBar current={currentIndex + 1} total={questions.length} />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs text-gray-400">
          問題 {currentIndex + 1} / {questions.length}
        </p>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colors.badge}`}>
          {CATEGORY_ICONS[currentQuestion.category]}{" "}
          {CATEGORY_LABELS[currentQuestion.category]}
        </span>
      </div>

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
          {currentIndex + 1 >= questions.length ? "結果を見る" : "次の問題"}
        </button>
      )}
    </main>
  );
}
