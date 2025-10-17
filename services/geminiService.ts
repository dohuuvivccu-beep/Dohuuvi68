
import { GoogleGenAI, Modality } from "@google/genai";

export const generateImage = async (
  base64ImageData: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    
    throw new Error("Không tìm thấy dữ liệu hình ảnh trong phản hồi của API.");
  } catch (error) {
    console.error("Lỗi API Gemini:", error);
    throw new Error("Đã xảy ra sự cố khi tạo ảnh. Vui lòng thử lại.");
  }
};
