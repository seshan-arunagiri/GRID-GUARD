
import { GoogleGenAI, Type } from "@google/genai";
import { Device, GeminiAnalysis } from '../types';
import { FAULT_TYPE_DETAILS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A brief, actionable summary for a field technician.",
    },
    potentialCauses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-4 likely causes for this type of fault.",
    },
    safetyPrecautions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of critical safety precautions to take before addressing the fault.",
    },
  },
  required: ["summary", "potentialCauses", "safetyPrecautions"],
};

export const analyzeFault = async (device: Device): Promise<GeminiAnalysis | null> => {
  if (!API_KEY) return null;

  const faultDetails = FAULT_TYPE_DETAILS[device.faultType];
  const prompt = `
    An electrical grid monitoring device has detected a fault. Analyze the situation and provide actionable information for a field technician.

    Device Information:
    - Name: ${device.name}
    - Location: ${device.location.name} (${device.location.lat.toFixed(4)}° N, ${device.location.lon.toFixed(4)}° E)
    - Fault Type: ${faultDetails.label} (${faultDetails.description})
    - Last Current Reading: ${device.currentReading.toFixed(2)} Amps

    Please provide a response in JSON format adhering to the specified schema. The tone should be professional, clear, and concise, prioritizing safety and efficiency.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: analysisSchema,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);
    
    return parsedJson as GeminiAnalysis;

  } catch (error) {
    console.error("Error analyzing fault with Gemini API:", error);
    return null;
  }
};
