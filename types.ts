
export type Tone = 'Witty' | 'Motivational' | 'Relatable' | 'Thought Leader' | 'Brand Voice';
export type Goal = 'Grow followers' | 'Drive engagement' | 'Show expertise';
export type Theme = 'light' | 'dark';
export type TweetLength = 'Short' | 'Medium' | 'Long';

export interface TweetIdea {
  id: string;
  idea: string;
  example: string;
  hashtags: string[];
  threadSuggestion: string;
}

export interface GenerationParams {
  niche: string;
  tone: Tone;
  goal: Goal;
  trend: string | null;
  numberOfIdeas: number;
  tweetLength: TweetLength;
}

export interface Source {
  uri: string;
  title: string;
}
