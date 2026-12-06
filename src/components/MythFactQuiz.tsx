import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/yeotContent';

interface MythFactQuizProps {
  onGoToExpressions: () => void;
}

type AnswerChoice = 'myth' | 'fact';

export function MythFactQuiz({ onGoToExpressions }: MythFactQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerChoice>>({});
  const [showSummary, setShowSummary] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const selectedChoice = answers[currentQuestion.id];
  const hasAnsweredCurrent = Boolean(selectedChoice);
  const isCurrentCorrect = selectedChoice === currentQuestion.correctAnswer;

  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctAnswer ? 1 : 0);
  }, 0);

  const handleSelect = (choice: AnswerChoice) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: choice }));
  };

  const handleNextQuestion = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  const progressPercent = showSummary
    ? 100
    : Math.round(((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / totalQuestions) * 100);

  const getScoreMessage = (points: number) => {
    if (points === 5) {
      return {
        title: 'Yeot Tradition Master!',
        subtitle:
          'You got all 5 right. You are ready to cheer on friends with authentic Korean exam-day wisdom.',
      };
    }
    if (points >= 3) {
      return {
        title: 'Warm Cultural Explorer!',
        subtitle:
          'Nice work! You know the sweet story behind sticky luck and exam-morning encouragement.',
      };
    }
    return {
      title: 'Curious Storyteller!',
      subtitle:
        'Every myth busted is a fun discovery. Try one more round or explore the English expressions next.',
    };
  };

  return (
    <section aria-labelledby="quiz-section-heading" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DCE4D7] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#4A6B54] tracking-wide">
            Part 2 · 5-Question Challenge
          </p>
          <h2
            id="quiz-section-heading"
            className="text-2xl sm:text-3xl font-semibold text-[#1F2E23] tracking-tight"
          >
            Myth or Fact Quiz
          </h2>
        </div>

        <div className="flex items-center gap-3 text-sm text-[#4A5D4E] tabular-nums">
          <span>
            {showSummary
              ? `Completed · ${score} of ${totalQuestions} correct`
              : `Question ${currentIdx + 1} of ${totalQuestions}`}
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="space-y-2">
        <div
          className="h-2 w-full rounded-full bg-[#E6EFE8] overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Quiz progress"
        >
          <div
            className="h-full bg-[#345E45] transition-all duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {!showSummary ? (
        <div className="rounded-3xl bg-[#FFFDF8] border border-[#DCE4D7] p-5 sm:p-8 shadow-[0_10px_30px_-14px_rgba(31,46,35,0.12)] space-y-6">
          {/* Statement */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#345E45]">
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Statement 0{currentIdx + 1}</span>
              <span aria-hidden="true">·</span>
              <span>Choose Myth or Fact</span>
            </div>

            <p className="font-display text-xl sm:text-2xl font-medium text-[#1F2E23] leading-snug text-balance">
              “{currentQuestion.statement}”
            </p>
          </div>

          {/* Choice Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['myth', 'fact'] as const).map((option) => {
              const label = option === 'myth' ? 'Myth' : 'Fact';
              const isSelected = selectedChoice === option;
              const isCorrectChoice = currentQuestion.correctAnswer === option;

              let buttonStyles =
                'bg-[#FAF6EE] border-[#DCE4D7] text-[#1F2E23] hover:bg-[#EFE9DA]';
              if (hasAnsweredCurrent) {
                if (isCorrectChoice) {
                  buttonStyles =
                    'bg-[#E6EFE8] border-[#345E45] text-[#1F2E23] ring-1 ring-[#345E45]';
                } else if (isSelected && !isCorrectChoice) {
                  buttonStyles =
                    'bg-[#F9EAE4] border-[#B44C32] text-[#5B2214]';
                } else {
                  buttonStyles =
                    'bg-[#FAF6EE] border-[#E6EFE8] text-[#6E7F72] opacity-70';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(option)}
                  disabled={hasAnsweredCurrent}
                  className={`min-h-[56px] px-5 py-3.5 rounded-2xl border text-left font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45] ${buttonStyles}`}
                >
                  <div>
                    <span className="block text-base font-semibold">{label}</span>
                    <span className="block text-xs opacity-80">
                      {option === 'myth' ? 'Not actually true' : 'True cultural detail'}
                    </span>
                  </div>
                  {hasAnsweredCurrent && isCorrectChoice && (
                    <CheckCircle2
                      className="w-5 h-5 text-[#345E45] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrectChoice && (
                    <XCircle
                      className="w-5 h-5 text-[#B44C32] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback Panel */}
          {hasAnsweredCurrent && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-2xl p-4 sm:p-5 border space-y-4 ${
                isCurrentCorrect
                  ? 'bg-[#E6EFE8]/70 border-[#B8CEBF]'
                  : 'bg-[#F9EAE4]/70 border-[#E0B9AE]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#2C513A]" aria-hidden="true" />
                      <span className="text-[#2C513A]">
                        Correct — This is a{' '}
                        {currentQuestion.correctAnswer === 'fact' ? 'Fact' : 'Myth'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-[#9E3D24]" aria-hidden="true" />
                      <span className="text-[#9E3D24]">
                        Not quite — It is actually a{' '}
                        {currentQuestion.correctAnswer === 'fact' ? 'Fact' : 'Myth'}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-[#2F4033]">
                  {currentQuestion.explanation}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#345E45] text-[#FFFDF8] text-sm font-medium flex items-center gap-2 hover:bg-[#284A36] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
                >
                  <span>
                    {currentIdx < totalQuestions - 1 ? 'Next Question' : 'See My Results'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Summary Screen */
        <div className="rounded-3xl bg-[#FFFDF8] border border-[#DCE4D7] p-6 sm:p-8 shadow-[0_10px_30px_-14px_rgba(31,46,35,0.12)] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#DCE4D7]">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#345E45]">
                Quiz Complete · Final Score
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2E23]">
                {getScoreMessage(score).title}
              </h3>
              <p className="text-sm text-[#4A5D4E] max-w-xl leading-relaxed">
                {getScoreMessage(score).subtitle}
              </p>
            </div>

            <div className="shrink-0 bg-[#E6EFE8] border border-[#B8CEBF] rounded-2xl px-5 py-4 text-center">
              <div className="font-display text-3xl font-semibold text-[#1F2E23] tabular-nums">
                {score} / {totalQuestions}
              </div>
              <div className="text-xs text-[#345E45] font-medium mt-0.5">
                Correct Answers
              </div>
            </div>
          </div>

          {/* Review List */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#1F2E23]">Question Review</h4>
            <ul className="divide-y divide-[#E6EFE8]">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const userAnswer = answers[q.id];
                const correct = userAnswer === q.correctAnswer;
                return (
                  <li key={q.id} className="py-3.5 first:pt-1 last:pb-1 space-y-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-[#1F2E23]">
                        <span className="tabular-nums text-[#4A6B54] mr-1.5">
                          0{idx + 1}.
                        </span>
                        {q.statement}
                      </p>
                      <span
                        className={`text-xs font-semibold shrink-0 flex items-center gap-1 whitespace-nowrap ${
                          correct ? 'text-[#2C513A]' : 'text-[#9E3D24]'
                        }`}
                      >
                        {correct ? (
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{q.correctAnswer === 'fact' ? 'Fact' : 'Myth'}</span>
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#4A5D4E]">{q.explanation}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#DCE4D7] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#DCE4D7] bg-[#FAF6EE] text-[#1F2E23] text-sm font-medium flex items-center gap-2 hover:bg-[#EFE9DA] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Retake Quiz</span>
            </button>

            <button
              type="button"
              onClick={onGoToExpressions}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#345E45] text-[#FFFDF8] text-sm font-medium flex items-center gap-2 hover:bg-[#284A36] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
            >
              <span>Review 3 English Expressions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
