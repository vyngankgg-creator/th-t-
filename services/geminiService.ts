
import { GoogleGenAI } from "@google/genai";

export async function processAltarImage(
  base64Image: string,
  stylePrompt: string,
  onProgress?: (msg: string) => void
): Promise<string | null> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  // Khởi tạo model Gemini 3 Pro Image cho chất lượng cao nhất và độ chân thực tối đa
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    onProgress?.("Đang phân tích chi tiết sản phẩm và bối cảnh...");
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: 'image/png',
            },
          },
          {
            text: `INSTRUCTION: This image contains a specific Vietnamese altar product. 
            TASK: Place this EXACT product into a highly realistic environment. 
            CRITICAL RULE: DO NOT modify, redraw, or change the shape, color, texture, or details of the product itself. 
            The product must remain 100% original. 
            ENVIRONMENT: ${stylePrompt}. 
            PHOTOGRAPHY STYLE: Use cinematic lighting, shallow depth of field (bokeh), 8k resolution, photorealistic textures, and realistic shadows/reflections that make the product look like it was professionally photographed in that room.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "4:3",
          imageSize: "1K" // Cân bằng giữa chất lượng và tốc độ
        }
      }
    });

    if (!response.candidates?.[0]?.content?.parts) return null;

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
