
import { GoogleGenAI, Type } from '@google/genai';
import type { GenerationParams, TweetIdea, TweetLength, Source } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Please set it to use the Gemini API.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const tweetIdeasSchema = {
  type: Type.OBJECT,
  properties: {
    ideas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          idea: { type: Type.STRING, description: 'A concise summary of the tweet idea.' },
          example: { type: Type.STRING, description: 'A full, ready-to-post tweet example.' },
          hashtags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'An array of 3-5 relevant hashtags (without the # symbol).'
          },
          threadSuggestion: { type: Type.STRING, description: 'Optional suggestion for a thread. Can be an empty string if not applicable.' }
        },
        required: ['idea', 'example', 'hashtags', 'threadSuggestion']
      }
    }
  },
  required: ['ideas']
};

const trendsSchema = {
    type: Type.OBJECT,
    properties: {
        trends: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'An array of 5-7 trending topics or hashtags.'
        }
    },
    required: ['trends']
};

const getTweetLengthInstruction = (length: TweetLength): string => {
    switch (length) {
        case 'Short':
            return 'must be short, ideally under 140 characters';
        case 'Medium':
            return 'must be a standard tweet length, under 280 characters';
        case 'Long':
            return 'can be longer, around 280 characters, and should be suitable as a thread starter';
        default:
            return 'must be under 280 characters';
    }
}

export const generateTweetIdeas = async (params: GenerationParams): Promise<{ ideas: Omit<TweetIdea, 'id'>[], sources: Source[] }> => {
  const { niche, tone, goal, trend, numberOfIdeas, tweetLength } = params;

  const trendInstruction = trend 
    ? `Crucially, you must subtly incorporate this trending topic: "${trend}".` 
    : '';
  
  const lengthInstruction = getTweetLengthInstruction(tweetLength);

  const prompt = `
    You are a creative and witty social media ghostwriter for top X (formerly Twitter) influencers, celebrated for your ability to craft content that sounds genuinely human, relatable, and never robotic.
    Your task is to generate ${numberOfIdeas} highly engaging tweet ideas that deeply resonate with the user's audience.

    User's specifications:
    - Niche/Topic: "${niche}"
    - Desired Tone: "${tone}"
    - Primary Goal: "${goal}"
    ${trendInstruction}

    **Crucial Instructions for Human-like Content:**
    - **Sound Authentic:** Write as a real person would. Use conversational language, contractions (like "don't", "it's"), and a natural flow. Avoid overly formal language or corporate jargon.
    - **Be Creative & Unpredictable:** Steer clear of generic or cliché ideas. Surprise the user with unique angles, contrarian takes, or fresh perspectives on the niche.
    - **Incorporate Emotion:** Depending on the tone, infuse the examples with humor, empathy, curiosity, or excitement.
    - **Use Emojis Sparingly & Naturally:** Add 1-2 relevant emojis to enhance the message, not just for decoration.
    - **Encourage Interaction:** Frame some tweets as questions or prompts to encourage replies and community discussion.

    For each of the ${numberOfIdeas} ideas, provide:
    1. A concise summary of the core idea. This should capture the creative angle.
    2. A complete, ready-to-post example tweet. This example ${lengthInstruction}. It must embody all the "human-like" instructions above.
    3. An array of 3-5 relevant hashtags (just the text, without the '#' symbol). Mix popular and niche hashtags.
    4. An optional, brief suggestion for expanding the idea into a thread. If no thread is suitable, return an empty string for this field.

    Return your response as a valid JSON object adhering to the provided schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.85,
        topP: 0.95,
        responseMimeType: 'application/json',
        responseSchema: tweetIdeasSchema,
      },
    });

    const parsed = JSON.parse(response.text);
    const sources: Source[] = []; // Sources are disabled as search tool is removed for stability.

    if (parsed && Array.isArray(parsed.ideas)) {
        const ideas = parsed.ideas.map((idea: any) => ({
            ...idea,
            hashtags: idea.hashtags || []
        }));
        return { ideas, sources };
    } else {
        throw new Error('Invalid JSON structure received from API.');
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate content from Gemini API.");
  }
};

export const getTrendingTopics = async (): Promise<string[]> => {
    const prompt = `
        You are a trend analysis expert. Your task is to identify 5 to 7 of the most current and significant trending topics on social media, especially X (formerly Twitter).
        These can be hashtags (without the #) or general topics. Focus on globally relevant or US-based trends.

        Return your response as a valid JSON object adhering to the provided schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0.5,
                responseMimeType: 'application/json',
                responseSchema: trendsSchema,
            },
        });

        const parsed = JSON.parse(response.text);

        if (parsed && Array.isArray(parsed.trends)) {
            return parsed.trends;
        } else {
            throw new Error('Invalid JSON structure for trends received from API.');
        }

    } catch (error) {
        console.error("Error calling Gemini API for trends:", error);
        throw new Error("Failed to generate trends from Gemini API.");
    }
};
