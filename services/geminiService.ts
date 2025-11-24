import { GoogleGenAI, Type } from "@google/genai";
import { Candidate, SearchParams } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchCandidates = async (params: SearchParams): Promise<Candidate[]> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `Generate 3 fictional but realistic tech candidate profiles for a recruitment platform.
  User Search Criteria:
  - Specialization: ${params.specialization || "General Tech"}
  - Region: ${params.region || "Global"}
  - Uses AI Tools: ${params.useAI ? "Yes" : "No preference"}

  Create candidates that match these criteria. If the criteria are vague, make reasonable assumptions for a tech context.
  Return a JSON array.`;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              role: { type: Type.STRING },
              location: { type: Type.STRING },
              matchScore: { type: Type.NUMBER, description: "A percentage match from 70 to 99" },
              skills: { type: Type.ARRAY, items: { type: Type.STRING } },
              bio: { type: Type.STRING, description: "A short 1-sentence professional summary" }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Candidate[];
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback mock data in case of error
    return [
      {
        id: "1",
        name: "Alex Rivera",
        role: params.specialization || "Senior Developer",
        location: params.region || "San Francisco, CA",
        matchScore: 95,
        skills: ["React", "Node.js", "TypeScript"],
        bio: "Experienced full-stack engineer with a passion for scalable architecture."
      },
      {
        id: "2",
        name: "Jordan Lee",
        role: params.specialization || "Tech Lead",
        location: "Remote",
        matchScore: 88,
        skills: ["Python", "AWS", "Docker"],
        bio: "Cloud-native specialist focused on DevOps and automation."
      }
    ];
  }
};

export const generateInterviewQuestion = async (role: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a single, insightful, technical interview question for a ${role}. Keep it concise.`,
        });
        return response.text || "Describe a challenging technical problem you solved recently.";
    } catch (e) {
        console.error(e);
        return "Tell me about your experience with this technology.";
    }
}