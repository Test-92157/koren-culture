import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, BookOpen, Hand } from 'lucide-react';
import { STORY_CARDS } from '../data/yeotContent';

interface StoryDeckProps {
  onGoToQuiz: () => void;
}

const SWIPE_CONFIDENCE_THRESHOLD = 45;

export function StoryDeck({ onGoToQuiz }: StoryDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [visitedIndices, setVisitedIndices] = useState<Record<number, boolean>>({ 0: true });

  const totalCards = STORY_CARDS.length;
  const activeCard = STORY_CARDS[currentIndex];
  const isLastCard = currentIndex === totalCards - 1;

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= totalCards || nextIndex === currentIndex) {
        return;
      }
      setDirection(nextIndex > currentIndex ? 1 : -1);
      setCurrentIndex(nextIndex);
      setVisitedIndices((prev) => ({ ...prev, [nextIndex]: true }));
    },
    [currentIndex, totalCards]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < totalCards - 1) {
      goToIndex(currentIndex + 1);
    }
  }, [currentIndex, totalCards, goToIndex]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      goToIndex(currentIndex - 1);
    }
  }, [currentIndex, goToIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_CONFIDENCE_THRESHOLD || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > SWIPE_CONFIDENCE_THRESHOLD || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const visitedCount = Object.keys(visitedIndices).length;

  return (
    <section aria-labelledby="story-section-heading" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DCE4D7] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#4A6B54] tracking-wide">
            Part 1 · Swipeable Storybook
          </p>
          <h2
            id="story-section-heading"
            className="text-2xl sm:text-3xl font-semibold text-[#1F2E23] tracking-tight"
          >
            Why Korean Students Eat Yeot
          </h2>
        </div>

        <div className="flex items-center gap-3 text-sm text-[#4A5D4E] tabular-nums">
          <span>
            Chapter {activeCard.chapter} of {totalCards}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {visitedCount} of {totalCards} read
          </span>
        </div>
      </div>

      {/* Chapter Selector Tabs */}
      <div
        role="tablist"
        aria-label="Storybook chapters"
        className="grid grid-cols-4 gap-2 p-1.5 bg-[#EFE9DA] rounded-2xl"
      >
        {STORY_CARDS.map((card, index) => {
          const isActive = index === currentIndex;
          const isVisited = Boolean(visitedIndices[index]);
          return (
            <button
              key={card.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => goToIndex(index)}
              className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45] ${
                isActive
                  ? 'bg-[#FFFDF8] text-[#1F2E23] shadow-sm'
                  : isVisited
                    ? 'text-[#345E45] hover:bg-[#FAF6EE]/70'
                    : 'text-[#55685A] hover:bg-[#FAF6EE]/60'
              }`}
            >
              <span className="tabular-nums font-semibold">0{card.chapter}</span>
              <span className="hidden md:inline truncate">{card.subtitle}</span>
            </button>
          );
        })}
      </div>

      {/* Swipeable Storybook Spread */}
      <div className="relative overflow-hidden rounded-3xl bg-[#FFFDF8] border border-[#DCE4D7] shadow-[0_10px_30px_-14px_rgba(31,46,35,0.12)]">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.article
            key={activeCard.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={handleDragEnd}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch touch-pan-y cursor-grab active:cursor-grabbing select-none"
          >
            {/* Left Page: Storybook Illustration */}
            <div className="lg:col-span-6 p-4 sm:p-6 bg-[#F3EDE0]/60 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DCE4D7]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E6EFE8] border border-[#DCE4D7]">
                {!failedImages[activeCard.id] ? (
                  <img
                    src={activeCard.imageUrl}
                    alt={activeCard.imageAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeCard.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E6EFE8] to-[#F3EDE0] text-[#345E45]">
                    <BookOpen className="w-10 h-10 mb-3 opacity-80" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-[#1F2E23]">
                      {activeCard.title}
                    </p>
                    <p className="text-sm text-[#4A5D4E] mt-1">{activeCard.subtitle}</p>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-[#55685A]">
                <span className="flex items-center gap-1.5">
                  <Hand className="w-3.5 h-3.5 text-[#345E45]" aria-hidden="true" />
                  <span>Swipe card left or right</span>
                </span>
                <span className="tabular-nums">
                  Page {activeCard.chapter} / {totalCards}
                </span>
              </div>
            </div>

            {/* Right Page: Narrative & Cultural Note */}
            <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#345E45]">
                    Chapter {activeCard.chapter} · {activeCard.subtitle}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2E23] leading-tight text-balance">
                    {activeCard.title}
                  </h3>
                </div>

                <p className="text-[15px] sm:text-base leading-relaxed text-[#2F4033]">
                  {activeCard.storyText}
                </p>

                <div className="pt-4 border-t border-[#E6EFE8] space-y-1.5">
                  <p className="text-xs font-semibold text-[#345E45]">
                    Storybook Footnote
                  </p>
                  <p className="text-sm leading-relaxed text-[#4A5D4E]">
                    {activeCard.culturalNote}
                  </p>
                </div>
              </div>

              {/* Card Navigation Controls */}
              <div className="pt-4 border-t border-[#DCE4D7] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE4D7] bg-[#FAF6EE] text-[#1F2E23] text-sm font-medium flex items-center gap-1.5 transition-colors hover:bg-[#EFE9DA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                {/* Progress dots */}
                <div className="flex items-center gap-2" aria-hidden="true">
                  {STORY_CARDS.map((card, idx) => (
                    <span
                      key={card.id}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        idx === currentIndex
                          ? 'w-6 bg-[#345E45]'
                          : 'w-2 bg-[#CBD8C7]'
                      }`}
                    />
                  ))}
                </div>

                {!isLastCard ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#345E45] text-[#FFFDF8] text-sm font-medium flex items-center gap-1.5 transition-colors hover:bg-[#284A36] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToQuiz}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#345E45] text-[#FFFDF8] text-sm font-medium flex items-center gap-1.5 transition-colors hover:bg-[#284A36] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
                  >
                    <span>Start Quiz</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
