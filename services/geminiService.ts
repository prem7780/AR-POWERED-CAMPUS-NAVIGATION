import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { IndoorStep } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Identifies a landmark/building from a base64 image string.
 * Returns a markdown formatted string.
 */
export const identifyLandmark = async (base64Image: string): Promise<string> => {
  try {
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Switch to a model that supports JSON mode and multimodal input
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          {
            text: "Identify this campus building/landmark. Return a JSON object with 'name' (string) and 'description' (markdown string, max 50 words). If not recognized, set name to 'Unknown'."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING }
          }
        }
      }
    });

    const json = JSON.parse(response.text || "{}");
    if (json.name && json.name !== 'Unknown') {
        return `### ${json.name}\n\n${json.description}`;
    }
    return "Could not identify a specific campus building in this image. Try getting closer or changing the angle.";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return "An error occurred while analyzing the image. Please try again.";
  }
};

/**
 * Generates indoor navigation steps.
 */
export const getIndoorDirections = async (start: string, destination: string): Promise<IndoorStep[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Generate a realistic 4-6 step indoor navigation path for a university building from "${start}" to "${destination}". 
            Assume a generic modern campus building layout.
            Return ONLY JSON matching this schema:
            {
                "steps": [
                    {"instruction": "string", "direction": "straight" | "left" | "right" | "uturn" | "arrive" | "stairs_up" | "stairs_down"}
                ]
            }`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        steps: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    instruction: { type: Type.STRING },
                                    direction: { type: Type.STRING, enum: ["straight", "left", "right", "uturn", "arrive", "stairs_up", "stairs_down"] }
                                }
                            }
                        }
                    }
                }
            }
        });
        
        const data = JSON.parse(response.text || "{}");
        return data.steps || [];
    } catch (error) {
        console.error("Indoor Nav Error", error);
        return [
            { instruction: "Head towards the main elevator bank.", direction: "straight" },
            { instruction: "Go to the 3rd floor.", direction: "stairs_up" },
            { instruction: "Turn right at the hallway.", direction: "right" },
            { instruction: "Your destination is on the left.", direction: "arrive" }
        ];
    }
}

/**
 * Chat with the campus assistant.
 */
export const chatWithAssistant = async (
  history: { role: string; parts: { text: string }[] }[],
  message: string
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: history,
      config: {
        systemInstruction: "You are a helpful, knowledgeable campus guide assistant. Help students with navigation, events, and building information. Keep responses concise and friendly."
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "";
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm sorry, I'm having trouble connecting to the campus network right now.";
  }
};