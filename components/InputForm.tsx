
import React from 'react';
import type { Tone, Goal, TweetLength } from '../types';
import { LoaderIcon } from './icons/LoaderIcon';
import { HashtagIcon } from './icons/HashtagIcon';
import { XIcon } from './icons/XIcon';

interface InputFormProps {
  niche: string;
  setNiche: (niche: string) => void;
  tone: Tone;
  setTone: (tone: Tone) => void;
  goal: Goal;
  setGoal: (goal: Goal) => void;
  numberOfIdeas: number;
  setNumberOfIdeas: (num: number) => void;
  tweetLength: TweetLength;
  setTweetLength: (length: TweetLength) => void;
  onGenerate: () => void;
  isLoading: boolean;
  selectedTrend: string | null;
  clearTrend: () => void;
}

const toneOptions: Tone[] = ['Witty', 'Motivational', 'Relatable', 'Thought Leader', 'Brand Voice'];
const goalOptions: Goal[] = ['Drive engagement', 'Grow followers', 'Show expertise'];
const ideaCountOptions = [5, 7, 10];
const tweetLengthOptions: TweetLength[] = ['Short', 'Medium', 'Long'];

export const InputForm: React.FC<InputFormProps> = ({
  niche,
  setNiche,
  tone,
  setTone,
  goal,
  setGoal,
  numberOfIdeas,
  setNumberOfIdeas,
  tweetLength,
  setTweetLength,
  onGenerate,
  isLoading,
  selectedTrend,
  clearTrend
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-3">
          <label htmlFor="niche" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Niche / Topic
          </label>
          <input
            type="text"
            id="niche"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g., AI Startups, Vegan Cooking"
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label htmlFor="tone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Tone
          </label>
          <select
            id="tone"
            value={tone}
            onChange={(e) => setTone(e.target.value as Tone)}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {toneOptions.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="goal" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Goal
          </label>
          <select
            id="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value as Goal)}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {goalOptions.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
           <label htmlFor="numberOfIdeas" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Number of Ideas
          </label>
          <select
            id="numberOfIdeas"
            value={numberOfIdeas}
            onChange={(e) => setNumberOfIdeas(Number(e.target.value))}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {ideaCountOptions.map((num) => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tweet Length
        </label>
        <div className="flex space-x-2 rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
            {tweetLengthOptions.map(len => (
                <button
                    key={len}
                    onClick={() => setTweetLength(len)}
                    className={`w-full rounded-md py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${
                        tweetLength === len
                            ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow'
                            : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-600/50'
                    }`}
                >
                    {len}
                </button>
            ))}
        </div>
      </div>

      {selectedTrend && (
        <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-500/30 rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-blue-800 dark:text-blue-200">
            <HashtagIcon className="w-5 h-5" />
            <span>Using trend: <strong>{selectedTrend}</strong></span>
          </div>
          <button onClick={clearTrend} className="p-1 rounded-full text-blue-600 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-800/50">
            <XIcon className="w-4 h-4" />
          </button>
        </div>
      )}

      <button
        onClick={onGenerate}
        disabled={isLoading || !niche.trim()}
        className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200"
      >
        {isLoading ? (
          <>
            <LoaderIcon className="w-5 h-5 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          'Generate Ideas'
        )}
      </button>
    </div>
  );
};
