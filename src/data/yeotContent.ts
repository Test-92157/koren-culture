export interface StoryCardData {
  id: string;
  chapter: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  storyText: string;
  culturalNote: string;
}

export interface QuizQuestionData {
  id: string;
  statement: string;
  correctAnswer: 'myth' | 'fact';
  explanation: string;
}

export interface ExpressionData {
  id: string;
  number: string;
  phrase: string;
  pronunciation: string;
  partOfSpeech: string;
  meaning: string;
  exampleSentence: string;
  storyConnection: string;
}

export const STORY_CARDS: StoryCardData[] = [
  {
    id: 'what-is-yeot',
    chapter: 1,
    title: 'A Golden Traditional Sweet',
    subtitle: 'What is Yeot?',
    imageUrl: '/src/assets/images/story_what_is_yeot_1796021451587.jpg',
    imageAlt:
      'Watercolor storybook illustration of golden traditional Korean rice taffy candies on a ceramic dish with malt grains and wooden spoons on a sage green linen cloth.',
    storyText:
      'Yeot is a traditional Korean taffy crafted by slowly simmering steamed rice, corn, or sweet potatoes with sprouted barley malt. As it cools, the golden syrup turns glossy, chewy, and gently sweet—a beloved treat shared for centuries.',
    culturalNote:
      'Unlike refined sugar candies, classic grain Yeot has a warm, roasted caramel aroma that feels comforting on chilly autumn mornings.',
  },
  {
    id: 'sticky-wordplay',
    chapter: 2,
    title: 'The Secret of "Sticking"',
    subtitle: 'Why sticky candy brings luck',
    imageUrl: '/src/assets/images/story_sticky_luck_1796021452006.jpg',
    imageAlt:
      'Watercolor storybook illustration of two smiling students in autumn sweaters sharing golden stretchy taffy candy on a wooden campus bench with study notebooks.',
    storyText:
      'Why eat sticky candy right before a major exam? In everyday Korean, the verb meaning "to stick firmly" is the exact same verb used for "passing an exam" or "getting accepted to your dream university."',
    culturalNote:
      'Giving someone a chewy piece of Yeot is a lighthearted, affectionate pun: just like the taffy sticks, may your answers—and your admission—stick too!',
  },
  {
    id: 'exam-morning',
    chapter: 3,
    title: 'Cheers at the School Gate',
    subtitle: 'Exam morning traditions',
    imageUrl: '/src/assets/images/story_exam_morning_1796021452314.jpg',
    imageAlt:
      'Watercolor storybook illustration of a caring parent handing a sage green and cream ribbon-wrapped gift box of candy to a smiling student outside an autumn school gate.',
    storyText:
      'Each November on Suneung—South Korea’s nationwide college entrance exam—families and younger classmates wrap small boxes of Yeot in soft ribbons. Outside school gates, they hand them out with warm tea and quiet hugs.',
    culturalNote:
      'At the same time, students playfully avoid slippery foods like seaweed soup or noodles, joking that knowledge might "slip" right out of their minds.',
  },
  {
    id: 'brain-fuel',
    chapter: 4,
    title: 'Sweet Fuel for Steady Focus',
    subtitle: 'Science meets tradition',
    imageUrl: '/src/assets/images/story_brain_fuel_1796021453044.jpg',
    imageAlt:
      'Watercolor storybook illustration of a sunlit wooden study desk with an open notebook, warm herbal tea, and golden wrapped taffy squares by an open garden window.',
    storyText:
      'Beyond good-luck wishes, Yeot actually helps during long testing hours. Because barley malt breaks starches into natural maltose sugars, a small bite delivers quick, easy energy to a tired brain when exam nerves kick in.',
    culturalNote:
      'Think of Yeot as part lucky charm, part gentle energy snack—and a sweet reminder that the people who care about you are cheering you on.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestionData[] = [
  {
    id: 'q1',
    statement:
      'Korean students eat Yeot before exams mainly because it is intensely sour and shocks them awake.',
    correctAnswer: 'myth',
    explanation:
      'Myth! Yeot is naturally sweet, chewy, and comforting. Students eat it for its sticky wordplay luck and gentle grain-sugar energy—not sourness.',
  },
  {
    id: 'q2',
    statement:
      'The tradition comes from Korean wordplay where the verb "to stick" also means "to pass an exam."',
    correctAnswer: 'fact',
    explanation:
      'Fact! Just as sticky taffy clings firmly, students and families hope that test answers and university acceptance will "stick."',
  },
  {
    id: 'q3',
    statement:
      'On the morning of an exam, Korean families love serving slippery seaweed soup alongside Yeot for extra luck.',
    correctAnswer: 'myth',
    explanation:
      'Myth! Seaweed soup is famous for being slippery, so test-takers playfully avoid it before exams out of superstition that their luck might "slip away."',
  },
  {
    id: 'q4',
    statement:
      'Traditional Yeot is made with fermented grains and malt, offering quick natural sugars that help fuel concentration.',
    correctAnswer: 'fact',
    explanation:
      'Fact! Malt enzymes convert grain starches into natural maltose, giving nervous test-takers a fast, steady boost of brain fuel.',
  },
  {
    id: 'q5',
    statement:
      'Only art and music students eat Yeot before exams, while math students prefer spicy rice cakes.',
    correctAnswer: 'myth',
    explanation:
      'Myth! Students of every subject—from high school seniors taking Suneung to language learners and university test-takers—share Yeot as a universal cheer.',
  },
];

export const ENGLISH_EXPRESSIONS: ExpressionData[] = [
  {
    id: 'break-a-leg',
    number: '01',
    phrase: 'Break a leg!',
    pronunciation: 'brayk uh leg',
    partOfSpeech: 'Idiom',
    meaning:
      'A warm, playful way to wish someone good luck right before an exam, presentation, or big moment.',
    exampleSentence:
      'You studied all month for tomorrow’s test—here is a piece of Yeot, now go break a leg!',
    storyConnection:
      'Like gifting sticky Yeot with a smile, this phrase turns pre-exam jitters into upbeat encouragement without sounding too serious.',
  },
  {
    id: 'stick-the-landing',
    number: '02',
    phrase: 'Stick the landing',
    pronunciation: 'stik thuh lan-ding',
    partOfSpeech: 'Idiom',
    meaning:
      'To finish a challenging task cleanly, confidently, and successfully under pressure.',
    exampleSentence:
      'After weeks of steady practice, Mina walked into the exam hall ready to stick the landing.',
    storyConnection:
      'Just like the Korean wish of "sticking" to your exam goal, sticking the landing means finishing strong when it matters most.',
  },
  {
    id: 'hit-the-spot',
    number: '03',
    phrase: 'Hit the spot',
    pronunciation: 'hit thuh spot',
    partOfSpeech: 'Idiom',
    meaning:
      'To be exactly what you needed at the right moment—especially a comforting snack, drink, or break.',
    exampleSentence:
      'After hours of studying for finals, a warm mug of tea and a piece of chewy Yeot really hit the spot.',
    storyConnection:
      'When exam nerves make you tired or hungry, a small bite of sweet grain Yeot gives your brain the gentle boost that hits the spot.',
  },
];
