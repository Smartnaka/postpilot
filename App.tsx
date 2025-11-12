
import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { IdeaCard } from './components/IdeaCard';
import { LoaderIcon } from './components/icons/LoaderIcon';
import { generateTweetIdeas, getTrendingTopics } from './services/geminiService';
import type { TweetIdea, Tone, Goal, Theme, TweetLength, Source } from './types';


const LinkIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"></path>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"></path>
  </svg>
);

const Sources: React.FC<{ sources: Source[] }> = ({ sources }) => {
    return (
        <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                Sourced from the web for accuracy:
            </h4>
            <ul className="space-y-1">
                {sources.map((source, index) => (
                    <li key={index}>
                        <a 
                            href={source.uri} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            <LinkIcon className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate">{source.title || new URL(source.uri).hostname}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}


const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // Form inputs
  const [niche, setNiche] = useState('');
  const [tone, setTone] = useState<Tone>('Witty');
  const [goal, setGoal] = useState<Goal>('Drive engagement');
  const [selectedTrend, setSelectedTrend] = useState<string | null>(null);
  const [numberOfIdeas, setNumberOfIdeas] = useState(7);
  const [tweetLength, setTweetLength] = useState<TweetLength>('Medium');

  // App state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedIdeas, setGeneratedIdeas] = useState<TweetIdea[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const [savedIdeas, setSavedIdeas] = useState<TweetIdea[]>([]);
  const [editingIdea, setEditingIdea] = useState<{id: string, text: string} | null>(null);

  // Trend state
  const [trends, setTrends] = useState<string[]>([]);
  const [trendsLoading, setTrendsLoading] = useState(true);
  const [trendsError, setTrendsError] = useState<string | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const fetchTrends = useCallback(async () => {
    setTrendsLoading(true);
    setTrendsError(null);
    try {
      const fetchedTrends = await getTrendingTopics();
      setTrends(fetchedTrends);
    } catch (err) {
      setTrendsError('Could not fetch trends.');
    } finally {
      setTrendsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTrends();
  }, [fetchTrends]);

  const handleGenerate = useCallback(async () => {
    if (!niche.trim()) {
      setError('Please enter a niche or topic.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedIdeas([]);
    setSources([]);

    try {
      const { ideas, sources: fetchedSources } = await generateTweetIdeas({ niche, tone, goal, trend: selectedTrend, numberOfIdeas, tweetLength });
      setGeneratedIdeas(ideas.map((idea, index) => ({...idea, id: `${Date.now()}-${index}`})));
      setSources(fetchedSources);
    } catch (err) {
      setError('Failed to generate ideas. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [niche, tone, goal, selectedTrend, numberOfIdeas, tweetLength]);

  const toggleSaveIdea = (ideaToToggle: TweetIdea) => {
    setSavedIdeas(prev => 
      prev.some(idea => idea.id === ideaToToggle.id)
        ? prev.filter(idea => idea.id !== ideaToToggle.id)
        : [...prev, ideaToToggle]
    );
  };
  
  const handleUpdateIdeaText = (id: string, newText: string) => {
    setGeneratedIdeas(prev => prev.map(idea => idea.id === id ? {...idea, example: newText} : idea));
    setEditingIdea(null);
  }

  const isIdeaSaved = (ideaId: string) => savedIdeas.some(idea => idea.id === ideaId);

  return (
    <div className={`flex h-screen font-sans text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-gray-900 transition-colors duration-300`}>
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setSidebarOpen}
        savedIdeas={savedIdeas}
        trends={trends}
        trendsLoading={trendsLoading}
        trendsError={trendsError}
        onRetryTrends={fetchTrends}
        selectedTrend={selectedTrend}
        onSelectTrend={setSelectedTrend}
        onRemoveSaved={toggleSaveIdea}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          theme={theme} 
          setTheme={setTheme} 
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white">PostPilot</h1>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-2 mb-8">
              Your AI co-pilot for viral X (Twitter) content.
            </p>
            
            <InputForm
              niche={niche}
              setNiche={setNiche}
              tone={tone}
              setTone={setTone}
              goal={goal}
              setGoal={setGoal}
              numberOfIdeas={numberOfIdeas}
              setNumberOfIdeas={setNumberOfIdeas}
              tweetLength={tweetLength}
              setTweetLength={setTweetLength}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              selectedTrend={selectedTrend}
              clearTrend={() => setSelectedTrend(null)}
            />

            {error && (
              <div className="mt-8 text-center bg-red-100 dark:bg-red-900/30 border border-red-400 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg" role="alert">
                <strong className="font-bold">Oops! </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            <div className="mt-10">
              {isLoading && (
                <div className="flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                  <LoaderIcon className="w-10 h-10 animate-spin" />
                  <p className="mt-4 text-lg">Generating brilliant ideas...</p>
                </div>
              )}

              {!isLoading && generatedIdeas.length > 0 && (
                <div className="space-y-4">
                  {sources.length > 0 && <Sources sources={sources} />}
                  {generatedIdeas.map((idea) => (
                    <IdeaCard 
                      key={idea.id} 
                      idea={idea} 
                      isSaved={isIdeaSaved(idea.id)}
                      onToggleSave={toggleSaveIdea}
                      isEditing={editingIdea?.id === idea.id}
                      onEdit={() => setEditingIdea({id: idea.id, text: idea.example})}
                      onCancelEdit={() => setEditingIdea(null)}
                      onSaveEdit={handleUpdateIdeaText}
                    />
                  ))}
                </div>
              )}
              
              {!isLoading && !error && generatedIdeas.length === 0 && (
                 <div className="text-center py-12 px-6 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">Your ideas will appear here</h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Fill out the form above and click "Generate Ideas" to get started.</p>
                  </div>
              )}

            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
