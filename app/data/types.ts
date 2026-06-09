import strategiesJson from './strategies.json';

export type Market = 'Forex' | 'Stocks' | 'Crypto' | 'Indices' | 'All';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ChartType =
  | 'breakout'
  | 'crossover'
  | 'retracement'
  | 'range'
  | 'momentum';

export interface QuizCard {
  question: string;
  answer: string;
}

export interface Strategy {
  id: string;
  name: string;
  market: Market;
  timeframe: string;
  difficulty: Difficulty;
  chartType: ChartType;
  scottTeaser: string;
  scottExplanation: string;
  rules: string[];
  scottTip: string;
  quizCards: QuizCard[];
}

// The JSON is authored by hand and validated at build time, so a single cast
// here keeps the rest of the app fully typed.
export const strategies: Strategy[] = strategiesJson as Strategy[];

export const MARKET_FILTERS: Array<'All' | Market> = [
  'All',
  'Forex',
  'Stocks',
  'Crypto',
  'Indices',
];

export function getStrategyById(id: string): Strategy | undefined {
  return strategies.find((strategy) => strategy.id === id);
}

/** Splits Scott's explanation string into individual paragraphs for rendering. */
export function explanationParagraphs(strategy: Strategy): string[] {
  return strategy.scottExplanation
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);
}
