import React from 'react';
import type { TweetIdea } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { XIcon } from './icons/XIcon';
import { HashtagIcon } from './icons/HashtagIcon';
import { RetryIcon } from './icons/RetryIcon';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  savedIdeas: TweetIdea[];
  trends: string[];
  trendsLoading: boolean;
  trendsError: string | null;
  onRetryTrends: () => void;
  selectedTrend: string | null;
  onSelectTrend: (trend: string | null) => void;
  onRemoveSaved: (idea: TweetIdea) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  setIsOpen, 
  savedIdeas, 
  trends, 
  trendsLoading, 
  trendsError, 
  onRetryTrends,
  selectedTrend, 
  onSelectTrend, 
  onRemoveSaved 
}) => {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/30 z-30 lg:hidden transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={`fixed top-0 left-0 w-72 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-40 transform transition-transform lg:relative lg:translate-x-0 lg:flex-shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 lg:hidden">
            <h2 className="font-bold text-lg">Menu</h2>
            <button onClick={() => setIsOpen(false)} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                <XIcon className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-8">
            <section>
              <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-sm mb-3 uppercase tracking-wider">Recent Trends</h3>
              {trendsLoading && (
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="bg-gray-200 dark:bg-gray-700/50 h-8 rounded-md animate-pulse" />
                  ))}
                </div>
              )}
              
              {trendsError && !trendsLoading && (
                <div className="text-center text-sm text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 p-3 rounded-md">
                  <p>{trendsError}</p>
                  <button onClick={onRetryTrends} className="mt-2 flex items-center justify-center gap-1 w-full text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                    <RetryIcon className="w-4 h-4" />
                    Retry
                  </button>
                </div>
              )}

              {!trendsLoading && !trendsError && (
                <ul className="space-y-2">
                  {trends.map(trend => (
                    <li key={trend}>
                      <button
                        onClick={() => onSelectTrend(trend === selectedTrend ? null : trend)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-2 ${
                          selectedTrend === trend
                            ? 'bg-blue-500 text-white font-semibold'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        <HashtagIcon className="w-4 h-4" />
                        {trend}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-sm mb-3 uppercase tracking-wider">Saved Ideas</h3>
              {savedIdeas.length > 0 ? (
                <ul className="space-y-2">
                  {savedIdeas.map(idea => (
                    <li key={idea.id} className="group flex items-start gap-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                      <p className="flex-1 text-sm text-gray-600 dark:text-gray-300 leading-snug">
                        {idea.example}
                      </p>
                      <button 
                        onClick={() => onRemoveSaved(idea)} 
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity p-1"
                        title="Remove idea"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-400 dark:text-gray-500 px-2">No ideas saved yet.</p>
              )}
            </section>
          </div>
        </div>
      </aside>
    </>
  );
};
