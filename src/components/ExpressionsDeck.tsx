import { useState } from 'react';
import { Volume2, Check, RotateCcw } from 'lucide-react';
import { ENGLISH_EXPRESSIONS, type ExpressionData } from '../data/yeotContent';

interface ExpressionsDeckProps {
  onRestartJourney: () => void;
}

export function ExpressionsDeck({ onRestartJourney }: ExpressionsDeckProps) {
  const [practicedIds, setPracticedIds] = useState<Record<string, boolean>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const practicedCount = Object.values(practicedIds).filter(Boolean).length;
  const totalExpressions = ENGLISH_EXPRESSIONS.length;
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const togglePracticed = (id: string) => {
    setPracticedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSpeak = (item: ExpressionData) => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${item.phrase}. ${item.exampleSentence}`
    );
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.onstart = () => setSpeakingId(item.id);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section aria-labelledby="expressions-section-heading" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DCE4D7] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#4A6B54] tracking-wide">
            Part 3 · Everyday Exam Phrases
          </p>
          <h2
            id="expressions-section-heading"
            className="text-2xl sm:text-3xl font-semibold text-[#1F2E23] tracking-tight"
          >
            3 English Expressions to Try
          </h2>
        </div>

        <div className="flex items-center gap-3 text-sm text-[#4A5D4E] tabular-nums">
          <span>
            {practicedCount} of {totalExpressions} practiced
          </span>
        </div>
      </div>

      {/* 3 Expressions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {ENGLISH_EXPRESSIONS.map((item) => {
          const isPracticed = Boolean(practicedIds[item.id]);
          const isSpeaking = speakingId === item.id;

          return (
            <article
              key={item.id}
              className={`rounded-3xl p-6 border flex flex-col justify-between gap-5 transition-colors ${
                isPracticed
                  ? 'bg-[#EEF5F0] border-[#9BB9A5]'
                  : 'bg-[#FFFDF8] border-[#DCE4D7] shadow-[0_10px_30px_-14px_rgba(31,46,35,0.1)]'
              }`}
            >
              <div className="space-y-4">
                {/* Unboxed Metadata */}
                <div className="flex items-center justify-between gap-2 text-xs text-[#4A6B54]">
                  <span className="tabular-nums font-semibold">
                    Expression {item.number} · {item.partOfSpeech}
                  </span>
                  <span className="italic text-[#55685A]">/{item.pronunciation}/</span>
                </div>

                {/* Phrase Headline */}
                <h3 className="font-display text-2xl font-semibold text-[#1F2E23] leading-snug">
                  “{item.phrase}”
                </h3>

                {/* Meaning */}
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#345E45]">Meaning</p>
                  <p className="text-sm leading-relaxed text-[#2F4033]">{item.meaning}</p>
                </div>

                {/* Example */}
                <div className="pt-3 border-t border-[#DCE4D7] space-y-1">
                  <p className="text-xs font-semibold text-[#345E45]">Example</p>
                  <p className="text-sm italic leading-relaxed text-[#2F4033]">
                    “{item.exampleSentence}”
                  </p>
                </div>

                {/* Connection to Yeot */}
                <div className="pt-3 border-t border-[#DCE4D7] space-y-1">
                  <p className="text-xs font-semibold text-[#4A5D4E]">
                    Yeot Connection
                  </p>
                  <p className="text-xs leading-relaxed text-[#4A5D4E]">
                    {item.storyConnection}
                  </p>
                </div>
              </div>

              {/* Card Action Bar */}
              <div className="pt-3 border-t border-[#DCE4D7] flex items-center justify-between gap-2">
                {speechSupported && (
                  <button
                    type="button"
                    onClick={() => handleSpeak(item)}
                    aria-label={`Listen to ${item.phrase}`}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45] ${
                      isSpeaking
                        ? 'bg-[#345E45] border-[#345E45] text-[#FFFDF8]'
                        : 'bg-[#FAF6EE] border-[#DCE4D7] text-[#1F2E23] hover:bg-[#EFE9DA]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    <span>{isSpeaking ? 'Speaking...' : 'Listen'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => togglePracticed(item.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ml-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45] ${
                    isPracticed
                      ? 'bg-[#345E45] text-[#FFFDF8] hover:bg-[#284A36]'
                      : 'bg-[#E6EFE8] text-[#1F2E23] hover:bg-[#D5E5D9]'
                  }`}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{isPracticed ? 'Practiced' : 'Mark Practiced'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Completion Strip */}
      <div className="rounded-2xl bg-[#F3EDE0] border border-[#DCE4D7] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-[#1F2E23]">
            {practicedCount === totalExpressions
              ? 'All 3 expressions practiced — ready to wish a friend good luck!'
              : 'Practice each expression out loud and check it off as you go.'}
          </p>
          <p className="text-xs text-[#4A5D4E]">
            Revisit the story cards anytime to review why Korean students celebrate with Yeot.
          </p>
        </div>

        <button
          type="button"
          onClick={onRestartJourney}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FFFDF8] border border-[#DCE4D7] text-[#1F2E23] text-sm font-medium flex items-center gap-2 hover:bg-[#FAF6EE] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Back to Stories</span>
        </button>
      </div>
    </section>
  );
}
