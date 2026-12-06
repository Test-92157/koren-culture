import { useState } from 'react';
import { BookOpen, HelpCircle, MessageSquareQuote } from 'lucide-react';
import { StoryDeck } from './components/StoryDeck';
import { MythFactQuiz } from './components/MythFactQuiz';
import { ExpressionsDeck } from './components/ExpressionsDeck';

type AppSection = 'stories' | 'quiz' | 'expressions';

const NAV_ITEMS: { id: AppSection; label: string; shortLabel: string }[] = [
  { id: 'stories', label: 'Story Cards', shortLabel: 'Stories' },
  { id: 'quiz', label: 'Myth or Fact', shortLabel: 'Quiz' },
  { id: 'expressions', label: 'Expressions', shortLabel: 'Phrases' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('stories');

  const navigateTo = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF6EE] text-[#1F2E23]">
      {/* Top Bar: 3-zone layout (not fixed on mobile to keep sticky chrome under 15%) */}
      <header className="border-b border-[#DCE4D7] bg-[#FAF6EE]/95">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('stories');
            }}
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#1F2E23] whitespace-nowrap shrink-0 truncate max-w-[230px] sm:max-w-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
          >
            Eat Yeot!! Must-do before exam
          </a>

          {/* Zone 2: Single-line Text Navigation Links (Desktop) */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345E45] ${
                    isActive
                      ? 'border-[#345E45] text-[#1F2E23] font-semibold'
                      : 'border-transparent text-[#4A5D4E] hover:text-[#1F2E23] hover:border-[#B8CEBF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                navigateTo(activeSection === 'quiz' ? 'stories' : 'quiz')
              }
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#345E45] text-[#FFFDF8] text-xs sm:text-sm font-medium hover:bg-[#284A36] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45]"
            >
              {activeSection === 'quiz' ? 'Read Stories' : 'Take Quiz'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 md:pb-12 space-y-8 sm:space-y-10"
      >
        {/* Storybook Intro Header */}
        <section className="rounded-3xl bg-[#F3EDE0] border border-[#DCE4D7] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-medium text-[#345E45]">
              Cultural Storybook · Korean Exam Traditions
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1F2E23] tracking-tight leading-tight text-balance">
              Eat Yeot!! Must-do before exam
            </h1>
            <p className="text-sm sm:text-base text-[#3D4F41] leading-relaxed">
              Curious why Korean students share sticky golden taffy before major tests?
              Swipe through four short chapters, test your instincts with a Myth or Fact
              quiz, and practice three natural English expressions.
            </p>
          </div>

          {/* Unboxed Metadata + Section Switcher */}
          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D4E] tabular-nums">
              <span>4 Story Cards</span>
              <span aria-hidden="true">·</span>
              <span>5-Question Quiz</span>
              <span aria-hidden="true">·</span>
              <span>3 English Expressions</span>
            </div>

            <div
              role="tablist"
              aria-label="Choose activity"
              className="hidden sm:inline-flex items-center gap-1 p-1 bg-[#E6EFE8] border border-[#CBD8C7] rounded-xl"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => navigateTo(item.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345E45] ${
                      isActive
                        ? 'bg-[#FFFDF8] text-[#1F2E23] shadow-sm font-semibold'
                        : 'text-[#3D5645] hover:text-[#1F2E23]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Active Activity View */}
        {activeSection === 'stories' && (
          <StoryDeck onGoToQuiz={() => navigateTo('quiz')} />
        )}

        {activeSection === 'quiz' && (
          <MythFactQuiz onGoToExpressions={() => navigateTo('expressions')} />
        )}

        {activeSection === 'expressions' && (
          <ExpressionsDeck onRestartJourney={() => navigateTo('stories')} />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-[#DCE4D7] bg-[#F3EDE0]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between text-xs text-[#4A5D4E]">
          <span>Eat Yeot!! Must-do before exam · English Cultural Guide</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('stories')}
              className="hover:text-[#1F2E23] transition-colors cursor-pointer"
            >
              Stories
            </button>
            <button
              type="button"
              onClick={() => navigateTo('quiz')}
              className="hover:text-[#1F2E23] transition-colors cursor-pointer"
            >
              Quiz
            </button>
            <button
              type="button"
              onClick={() => navigateTo('expressions')}
              className="hover:text-[#1F2E23] transition-colors cursor-pointer"
            >
              Expressions
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Thumb-Zone Bottom Tab Bar (64px height, <15% viewport cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#FFFDF8]/95 backdrop-blur-md border-t border-[#DCE4D7]"
      >
        <div className="grid grid-cols-3 h-full max-w-md mx-auto">
          <button
            type="button"
            onClick={() => navigateTo('stories')}
            aria-current={activeSection === 'stories' ? 'page' : undefined}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeSection === 'stories'
                ? 'text-[#345E45] font-semibold'
                : 'text-[#55685A] hover:text-[#1F2E23]'
            }`}
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <span>Stories</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('quiz')}
            aria-current={activeSection === 'quiz' ? 'page' : undefined}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeSection === 'quiz'
                ? 'text-[#345E45] font-semibold'
                : 'text-[#55685A] hover:text-[#1F2E23]'
            }`}
          >
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
            <span>Quiz</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('expressions')}
            aria-current={activeSection === 'expressions' ? 'page' : undefined}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeSection === 'expressions'
                ? 'text-[#345E45] font-semibold'
                : 'text-[#55685A] hover:text-[#1F2E23]'
            }`}
          >
            <MessageSquareQuote className="w-5 h-5" aria-hidden="true" />
            <span>Phrases</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
