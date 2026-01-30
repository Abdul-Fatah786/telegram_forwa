import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const needsRephrasing = (text) => {
  return /breakeven|break even|adjust sl|move sl|close.*manually/i.test(text);
};

export const rephrase = async (text, entryPrice) => {
  try {
    const prompt = `Rephrase trading signal update concisely:
Original: "${text}"
Entry price: ${entryPrice}

Rules:
- "breakeven" → "Move sl to entry ${entryPrice}"
- "adjust sl to X" → "Move sl to X"
- "close manually" → "Close this trade manually now"
- Keep technical, short

Output only the rephrased text.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 100
    });

    return response.choices[0].message.content.trim();
  } catch (err) {
    console.error('OpenAI error:', err);
    return text; // Fallback to original
  }
};