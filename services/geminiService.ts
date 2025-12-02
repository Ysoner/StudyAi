import { GoogleGenAI, Type } from "@google/genai";
import { QuizData, Flashcard, KeyPoint, Slide } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data url prefix (e.g. "data:application/pdf;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const processPdf = async (file: File): Promise<{ 
  summary: string; 
  quiz: QuizData;
  flashcards: Flashcard[];
  keyPoints: KeyPoint[];
  slides: Slide[];
}> => {
  const base64Data = await fileToBase64(file);

  // 1. Summary Request
  const summaryPromise = (async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'application/pdf', data: base64Data } },
          { text: "Please provide a comprehensive, well-structured summary of this PDF document. Use markdown formatting with headers, bullet points, and bold text for key concepts. The summary should be in the same language as the document." }
        ]
      }
    });
    return response.text || "Failed to generate summary.";
  })();

  // 2. Quiz Request
  const quizPromise = (async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'application/pdf', data: base64Data } },
          { text: "Generate a challenging multiple-choice quiz based on the key concepts of this PDF. Create 5 to 10 questions. Return the result strictly in JSON format matching the schema provided. The content language should match the document language." }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A creative title for the quiz" },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Array of 4 possible answers"
                  },
                  correctAnswerIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING }
                },
                required: ["question", "options", "correctAnswerIndex", "explanation"]
              }
            }
          },
          required: ["title", "questions"]
        }
      }
    });
    const text = response.text;
    if (!text) throw new Error("No response from AI for quiz");
    return JSON.parse(text) as QuizData;
  })();

  // 3. Flashcards Request
  const flashcardsPromise = (async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'application/pdf', data: base64Data } },
          { text: "Create 10 study flashcards based on the most important terms and concepts in this document. Front should be a term or question, Back should be the definition or answer. Content language matches document." }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              front: { type: Type.STRING, description: "Term, Concept, or Question" },
              back: { type: Type.STRING, description: "Definition, Explanation, or Answer" }
            },
            required: ["front", "back"]
          }
        }
      }
    });
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Flashcard[];
  })();

  // 4. Key Points Request
  const keyPointsPromise = (async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'application/pdf', data: base64Data } },
          { text: "Extract the 5-8 most crucial key takeaways or main points from this document. Provide a short title and a concise description for each. Content language matches document." }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Short headline for the key point" },
              description: { type: Type.STRING, description: "Concise explanation" }
            },
            required: ["title", "description"]
          }
        }
      }
    });
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as KeyPoint[];
  })();

  // 5. Slides Request
  const slidesPromise = (async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'application/pdf', data: base64Data } },
          { text: "Create a presentation outline for this document. Generate 6-10 slides. For each slide, provide a Title, a list of bullet points for the content, and brief speaker notes. Content language matches document." }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Slide Title" },
              content: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Bullet points for the slide body"
              },
              speakerNotes: { type: Type.STRING, description: "Brief notes for the presenter" }
            },
            required: ["title", "content", "speakerNotes"]
          }
        }
      }
    });
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Slide[];
  })();

  const [summary, quiz, flashcards, keyPoints, slides] = await Promise.all([
    summaryPromise, 
    quizPromise, 
    flashcardsPromise,
    keyPointsPromise,
    slidesPromise
  ]);

  return { summary, quiz, flashcards, keyPoints, slides };
};