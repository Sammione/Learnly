import OpenAI from 'openai';

// NOTE: In a real app, this should be an environment variable
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || "",
  dangerouslyAllowBrowser: true // For prototype demonstration
});

export const getConceptExplanation = async (concept: string, level: string) => {
  const prompt = `Explain the concept of "${concept}" for a ${level} student in Nigeria. 
  Use localized examples (e.g., relating to local agriculture, markets in Lagos, or historical references).
  Keep it simple, engaging, and clear. 
  Format the response as a JSON object with: 
  {
    "title": "...",
    "explanation": "...",
    "localizedExample": "...",
    "keyTakeaways": ["...", "...", "..."]
  }`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });
    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('AI Error:', error);
    return null;
  }
};

export const generateExamQuestions = async (topic: string, level: string, numQuestions: number = 5) => {
  const prompt = `Generate ${numQuestions} exam questions on "${topic}" for a ${level} level student in Africa.
  Include multiple choice questions (MCQs).
  Format the response as a JSON object with:
  {
    "questions": [
      {
        "id": 1,
        "question": "...",
        "options": ["A", "B", "C", "D"],
        "answer": "...",
        "explanation": "..."
      }
    ]
  }`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });
    return JSON.parse(response.choices[0].message.content || '{"questions": []}');
  } catch (error) {
    console.error('AI Error:', error);
    return { questions: [] };
  }
};

export const chatWithAI = async (history: { role: 'user' | 'assistant' | 'system', content: string }[]) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: 'system', content: 'You are Learnly, an expert AI study assistant for Nigerian and African students. You are helpful, encouraging, and explain things using simple, relatable language and localized examples.' },
        ...history
      ],
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error('AI Error:', error);
    return "I'm sorry, I'm having trouble thinking right now. Please try again later.";
  }
};

export const generatePodcastScript = async (topic: string, level: string) => {
  const prompt = `Convert the topic of "${topic}" for a ${level} level student in Africa into a 2-minute podcast script. 
  The script should feature two hosts: "Tunde" (knowledgeable, encouraging) and "Zainab" (curious, asks deep questions).
  Use a conversational Nigerian tone (standard English with a local flair). 
  Break it into a JSON object with:
  {
    "title": "...",
    "duration": "2:30",
    "segments": [
      { "speaker": "Tunde", "text": "..." },
      { "speaker": "Zainab", "text": "..." }
    ],
    "summaryNote": "..."
  }`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });
    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error('AI Error:', error);
    return null;
  }
};
