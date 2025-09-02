import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `masterpiece, high quality, ${prompt}`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No image was generated.");
    }
  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    if (error instanceof Error) {
      // Re-throw the original error message which is more descriptive.
      throw new Error(error.message);
    }
    throw new Error("Failed to generate image due to an unknown error.");
  }
};

export const editImage = async (base64ImageDataUrl: string, prompt: string): Promise<string> => {
  try {
    const parts = base64ImageDataUrl.split(',');
    if (parts.length !== 2) {
      throw new Error("Invalid base64 data URL.");
    }
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const base64Data = parts[1];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
      const newBase64ImageBytes = imagePart.inlineData.data;
      return `data:${imagePart.inlineData.mimeType};base64,${newBase64ImageBytes}`;
    } else {
      throw new Error("The model did not return an edited image.");
    }

  } catch (error) {
    console.error("Error editing image with Gemini:", error);
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error("Failed to edit image due to an unknown error.");
  }
};