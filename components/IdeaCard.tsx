
import React, { useState, useEffect } from 'react';
import type { TweetIdea } from '../types';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';
import { EditIcon } from './icons/EditIcon';
import { BookmarkIcon } from './icons/BookmarkIcon';
import { ThreadIcon } from './icons/ThreadIcon';

interface IdeaCardProps {
  idea: TweetIdea;
  isSaved: boolean;
  onToggleSave: (idea: TweetIdea) => void;
  isEditing: boolean;
  onEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, text: string) => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, isSaved, onToggleSave, isEditing, onEdit, onCancelEdit, onSaveEdit }) => {
  const [copied, setCopied] = useState(false);
  const [editedText, setEditedText] = useState(idea.example);

  useEffect(() => {
      setEditedText(idea.example);
  }, [idea.example])

  const handleCopy = () => {
    navigator.clipboard.writeText(idea.example);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveClick = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        onSaveEdit(idea.id, editedText);
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden transition-shadow hover:shadow-lg">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <p className="text-lg font-semibold text-gray-800 dark:text-white flex-1 pr-4">{idea.idea}</p>
          <div className="flex items-center space-x-2 flex-shrink-0">
            <button
              onClick={handleCopy}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title={copied ? "Copied!" : "Copy tweet"}
            >
              {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5" />}
            </button>
            <button
              onClick={onEdit}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="Edit tweet"
            >
              <EditIcon className="w-5 h-5" />
            </button>
            <button
              onClick={() => onToggleSave(idea)}
              className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                isSaved ? 'text-yellow-500' : 'text-gray-500 dark:text-gray-400'
              }`}
              title={isSaved ? "Unsave idea" : "Save idea"}
            >
              <BookmarkIcon className="w-5 h-5" isFilled={isSaved} />
            </button>
          </div>
        </div>

        {isEditing ? (
            <div className='mt-3'>
                <textarea 
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                    onKeyDown={handleSaveClick}
                    className='w-full p-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500'
                    rows={4}
                />
                <div className='flex items-center gap-2 mt-2'>
                    <button onClick={() => onSaveEdit(idea.id, editedText)} className='px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700'>Save</button>
                    <button onClick={onCancelEdit} className='px-3 py-1 text-sm bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500'>Cancel</button>
                </div>
            </div>
        ) : (
            <p className="mt-3 text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{idea.example}</p>
        )}
        
        <div className="mt-4 flex flex-wrap gap-2">
          {idea.hashtags.map((tag, index) => (
            <span key={index} className="px-2.5 py-1 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/50 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      {idea.threadSuggestion && (
        <div className="bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 px-5 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <ThreadIcon className="w-4 h-4 flex-shrink-0" />
            <p><strong>Thread idea:</strong> {idea.threadSuggestion}</p>
          </div>
        </div>
      )}
    </div>
  );
};
