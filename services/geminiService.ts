import { GoogleGenAI, Type } from "@google/genai";
import { BoundingBox, Keypoint } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Main analysis function using Gemini 2.5 Flash
 */
export const analyzeImage = async (
  base64Image: string,
  prompt: string,
  mode: 'text' | 'json' | 'box_overlay' | 'pose_estimation'
): Promise<{ text: string; boxes: BoundingBox[] }> => {
  try {
    const isDetection = mode === 'box_overlay';
    const isPose = mode === 'pose_estimation';
    
    // Clean base64 string
    const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");
    const mimeType = base64Image.match(/^data:(image\/\w+);base64,/)?.[1] || "image/jpeg";

    const parts: any[] = [
      {
        inlineData: {
          mimeType: mimeType,
          data: base64Data
        }
      },
      {
        text: prompt
      }
    ];

    const config: any = {
      temperature: 0.4,
      maxOutputTokens: 4000, // Increased to prevent JSON truncation
    };

    // Schema configuration
    if (isDetection) {
      config.responseMimeType = "application/json";
      config.responseSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            label: { type: Type.STRING },
            box_2d: {
              type: Type.ARRAY,
              items: { type: Type.NUMBER },
              description: "ymin, xmin, ymax, xmax"
            }
          }
        }
      };
    } else if (isPose) {
      config.responseMimeType = "application/json";
      config.responseSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            label: { type: Type.STRING },
            box_2d: {
              type: Type.ARRAY,
              items: { type: Type.NUMBER },
              description: "ymin, xmin, ymax, xmax"
            },
            keypoints: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        label: { type: Type.STRING, description: "e.g. nose, left_shoulder" },
                        point: { type: Type.ARRAY, items: { type: Type.NUMBER }, description: "y, x normalized coordinates" }
                    }
                }
            }
          }
        }
      };
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
      config: config
    });

    const textOutput = response.text || "";
    let boxes: BoundingBox[] = [];

    if ((isDetection || isPose) && textOutput.trim()) {
      try {
        // Robust cleaning: sometimes models wrap JSON in markdown even with mime type set
        let cleanText = textOutput.trim();
        if (cleanText.startsWith('```')) {
            cleanText = cleanText.replace(/^```(json)?\s*/i, '').replace(/\s*```$/, '');
        }

        const rawJson = JSON.parse(cleanText);
        
        if (Array.isArray(rawJson)) {
            boxes = rawJson.map((item: any): BoundingBox | null => {
                let keypoints: Keypoint[] = [];
                if (item.keypoints && Array.isArray(item.keypoints)) {
                    keypoints = item.keypoints.map((kp: any) => {
                        // Handle cases where point might be missing or invalid
                        if (!kp.point || kp.point.length < 2) return null;
                        return {
                            label: kp.label || 'unknown',
                            y: kp.point[0],
                            x: kp.point[1]
                        };
                    }).filter((k): k is Keypoint => k !== null);
                }

                if (item.box_2d && Array.isArray(item.box_2d) && item.box_2d.length === 4) {
                    return {
                        label: item.label || 'Object',
                        ymin: item.box_2d[0],
                        xmin: item.box_2d[1],
                        ymax: item.box_2d[2],
                        xmax: item.box_2d[3],
                        keypoints: keypoints.length > 0 ? keypoints : undefined
                    };
                }
                return null;
            }).filter((b): b is BoundingBox => b !== null);
        }
      } catch (e) {
        console.warn("Failed to parse JSON for detection/pose. Raw text:", textOutput);
        // Do not throw, just return empty boxes so app doesn't crash
      }
    }

    return { text: textOutput, boxes };

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Don't throw fatal error to UI, return empty result to keep app alive
    return { text: "Error during analysis. Please try again.", boxes: [] };
  }
};