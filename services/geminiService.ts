import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Safely initialize client only when needed to prevent crashes if key is missing during render
const getClient = () => {
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const generateBio = async (name: string, interests: string[], vibe: string): Promise<string> => {
  const client = getClient();
  if (!client) return "I love adventures and meeting new people!";

  try {
    const prompt = `Write a short, engaging, and witty dating app bio for ${name}. 
    Interests: ${interests.join(', ')}. 
    Vibe: ${vibe}. 
    Keep it under 150 characters. Do not use hashtags.`;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Bio Error", error);
    return `Just a ${vibe} person who loves ${interests[0] || 'fun'}.`;
  }
};

export const generateIcebreaker = async (myInterests: string[], theirInterests: string[], theirName: string): Promise<string> => {
  const client = getClient();
  if (!client) return `Hey ${theirName}, how's it going?`;

  try {
    const prompt = `Generate a playful and unique dating app opening line (icebreaker) to send to ${theirName}.
    My interests: ${myInterests.join(', ')}.
    Their interests: ${theirInterests.join(', ')}.
    Find common ground or make a fun observation. Keep it short.`;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim().replace(/^"|"$/g, '');
  } catch (error) {
    console.error("Gemini Icebreaker Error", error);
    return `Hey ${theirName}! I see you like ${theirInterests[0]}, that's cool!`;
  }
};

export const generateDateIdeas = async (location: string, myInterests: string[], theirInterests: string[]): Promise<string> => {
  const client = getClient();
  if (!client) return "How about getting coffee at a nice local spot?";

  try {
    const prompt = `Suggest 3 unique, creative, and specific date ideas in or near ${location} for two people.
    Person A likes: ${myInterests.join(', ')}.
    Person B likes: ${theirInterests.join(', ')}.
    Format as a concise bulleted list. Add a matching emoji for each.`;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Gemini Date Ideas Error", error);
    return "1. Visit a local museum 🎨\n2. Try a new hiking trail 🌲\n3. Go to a jazz bar 🎷";
  }
};