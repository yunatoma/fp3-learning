"use client";

import type { Question } from "@/types";

interface Props {
  question: Question;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  showFeedback?: boolean;
}

const OPTION_LABELS = ["A", "B", "C", "D"];

export default function QuizQuestion({ question, selectedIndex, onSelect, showFeedback = true }: Props) {
  const answered = selectedIndex !== null;

  const getOptionStyle = (index: number) => {
    if (!answered) {
      return "border-gray-200 bg-white hover:border-blue-400 hover:bg-blue-50 cursor-pointer text-gray-800";
    }
    if (!showFeedback) {
      return index === selectedIndex
        ? "border-blue-500 bg-blue-50 text-gray-800"
        : "border-gray-200 bg-white text-gray-800";
    }
    if (index === question.correctIndex) {
      return "border-green-500 bg-green-50 text-green-800";
    }
    if (index === selectedIndex) {
      return "border-red-500 bg-red-50 text-red-800";
    }
    return "border-gray-200 bg-gray-50 text-gray-400";
  };

  const getOptionLabelStyle = (index: number) => {
    if (!answered) return "bg-gray-100 text-gray-600";
    if (!showFeedback) {
      return index === selectedIndex ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600";
    }
    if (index === question.correctIndex) return "bg-green-500 text-white";
    if (index === selectedIndex) return "bg-red-500 text-white";
    return "bg-gray-200 text-gray-400";
  };

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-base leading-relaxed text-gray-800 font-medium">
          {question.question}
        </p>
      </div>

      <div className="space-y-2">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => !answered && onSelect(index)}
            disabled={answered}
            className={`w-full rounded-xl border-2 p-4 text-left transition-all ${getOptionStyle(index)}`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${getOptionLabelStyle(index)}`}
              >
                {OPTION_LABELS[index]}
              </span>
              <span className="text-sm leading-relaxed pt-0.5">{option}</span>
            </div>
          </button>
        ))}
      </div>

      {answered && showFeedback && (
        <div
          className={`rounded-xl border-2 p-4 ${
            selectedIndex === question.correctIndex
              ? "border-green-200 bg-green-50"
              : "border-orange-200 bg-orange-50"
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-lg shrink-0">
              {selectedIndex === question.correctIndex ? "✓" : "✗"}
            </span>
            <div>
              <p
                className={`font-bold text-sm mb-1 ${
                  selectedIndex === question.correctIndex
                    ? "text-green-700"
                    : "text-orange-700"
                }`}
              >
                {selectedIndex === question.correctIndex ? "正解！" : `不正解（正解：${OPTION_LABELS[question.correctIndex]}）`}
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {question.explanation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
