import { GoogleGenAI, Modality } from "@google/genai";
import type { GeneratedPost } from '../types';

// FIX: Use process.env.API_KEY as per the guidelines. This resolves the TypeScript error.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

async function generateLinkedInPost(sourceText: string): Promise<GeneratedPost> {
  // Use a more powerful model for text generation to ensure high quality and accuracy.
  const textModel = 'gemini-2.5-pro';
  const imageModel = 'gemini-2.5-flash-image';

  // Step 1: Summarize the news with the high-quality model
  const summaryPrompt = `Summarize the following AI news into 2-3 engaging sentences for a professional LinkedIn audience. Focus on the core breakthrough and its potential impact. Text: "${sourceText}"`;
  const summaryResponse = await ai.models.generateContent({
    model: textModel,
    contents: summaryPrompt,
  });
  const summary = summaryResponse.text;

  // Step 2: Generate the raw text content for the infographic.
  // This separates the creative writing from the design phase.
  const infographicTextPrompt = `Based on the following summary, generate the text content for a professional LinkedIn infographic. Structure your response as follows:
- The very first line MUST be a single, catchy, viral-ready title that summarizes the news in one sentence. Do NOT add any prefix like "Title:".
- Following the title, provide 2-3 concise bullet points that explain the core information.

Your entire output should ONLY be the title and the bullet points. Do not include any other text or labels.

Summary: "${summary}"`;
  
  const rawTextResponse = await ai.models.generateContent({
    model: textModel,
    contents: infographicTextPrompt,
  });
  const rawInfographicText = rawTextResponse.text;

  // Step 3: Use a dedicated proofreading step to eliminate errors.
  // This is a critical quality control gate.
  const proofreadPrompt = `You are an expert English proofreader with an obsessive attention to detail. Your sole task is to correct the following text.
- **Eliminate all spelling mistakes.**
- **Correct all grammatical errors.**
- **Improve vocabulary for a professional tech audience, but do not alter the core meaning.**
- **Output ONLY the corrected text.** The final output must be 100% flawless.

Text to correct:
---
${rawInfographicText}
---`;
  
  const proofreadResponse = await ai.models.generateContent({
    model: textModel,
    contents: proofreadPrompt,
  });
  const correctedInfographicText = proofreadResponse.text.trim();

  // Step 4: Generate the infographic using the pre-vetted, corrected text.
  // The image model is instructed to NOT alter the text.
  const infographicImagePrompt = `**PRIMARY GOAL: Create a visually stunning, viral-quality infographic for LinkedIn using the EXACT text provided below. Linguistic perfection is the top priority.**

**Text Content (CRITICAL: Use this verbatim. DO NOT change, add, or omit any words):**
---
${correctedInfographicText}
---

**Design & Quality Requirements:**
- **Linguistic Perfection**: You MUST use the text provided above. It has been pre-approved and proofread. Verify that every word on the final image matches the provided text perfectly. This is a non-negotiable, critical instruction.
- **Branding**: Place the official LinkedIn logo subtly in the top-left corner.
- **Aesthetic**: Sophisticated, clean, modern, and professional. It should look like a design from a top tech company.
- **Layout**: A well-structured, logical flow with effective use of whitespace.
- **Color Palette**: Use a professional palette (e.g., deep blues, charcoal grays) with a single, vibrant accent color (e.g., electric cyan, warm orange) to highlight key information.
- **Typography**: Modern, sans-serif font family. Clear hierarchy (bold headline, legible points). Crisp and perfectly aligned.
- **Visuals**: Complement the text with elegant, high-quality vector-style icons related to AI (neural networks, data, abstract concepts).
- **Resolution**: High-resolution and sharp.`;
  
  const imageResponse = await ai.models.generateContent({
    model: imageModel,
    contents: { parts: [{ text: infographicImagePrompt }] },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  let imageUrl = '';
  for (const part of imageResponse.candidates[0].content.parts) {
    if (part.inlineData) {
      const base64ImageBytes: string = part.inlineData.data;
      imageUrl = `data:image/png;base64,${base64ImageBytes}`;
      break;
    }
  }

  if (!imageUrl) {
    throw new Error('Failed to generate infographic image.');
  }

  // Step 5: Generate the viral LinkedIn caption with the high-quality model
  const captionPrompt = `**CRITICAL: Your entire output must be ONLY the caption text, ready to be copied and pasted. Do not include any introductory phrases like "Here is your caption", "Sure!", or any other conversational filler or markdown formatting.**

Generate a viral LinkedIn post caption based on the following summary. Your goal is to maximize engagement (likes, comments, shares) and establish thought leadership. Use this structure:
1.  **Hook (Attention):** Start with a powerful, scroll-stopping first line with a strong emoji. Ask a provocative question or state a bold claim related to the news.
2.  **Context (Interest & Desire):** Briefly explain the news in a conversational, story-like manner. What was the problem? What is the breakthrough? Why should the audience care? Frame it in terms of its impact on the industry or our future.
3.  **Insight (Value):** Add a short, unique personal insight or a forward-looking opinion. This is the "thought leadership" part. What is one non-obvious implication of this news?
4.  **Call-to-Action (Action):** End with a specific, open-ended question designed to spark genuine conversation, not just a generic "what are your thoughts?". For example, "How will this change the game for [specific field]?" or "What's one ethical hurdle we need to address before this goes mainstream?".
5.  **Hashtags (Discovery):** Provide a strategic mix of 5-8 hashtags. Include 2-3 broad tags (e.g., #AI), 3-4 niche tags relevant to the topic (e.g., #GenerativeAI), and 1-2 community tags (e.g., #FutureOfTech).

Summary: "${summary}"`;
  
  const captionResponse = await ai.models.generateContent({
    model: textModel,
    contents: captionPrompt,
  });
  const caption = captionResponse.text;

  return { imageUrl, caption };
}

export { generateLinkedInPost };