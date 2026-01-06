
import { GoogleGenAI, Type } from "@google/genai";

// Always initialize GoogleGenAI with a named parameter using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPriceInsights = async (brand: string, model: string, year: number, currentPrice: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analise o mercado automobilístico para um ${brand} ${model} ${year}. O preço atual pedido é R$ ${currentPrice}. Forneça em JSON: precoMedio, precoMin, precoMax, probabilidadeVenda (0-100), e um "insight" em português sugerindo ajustes de preço para vender mais rápido.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            precoMedio: { type: Type.NUMBER },
            precoMin: { type: Type.NUMBER },
            precoMax: { type: Type.NUMBER },
            probabilidadeVenda: { type: Type.NUMBER },
            insight: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const generateCarDescription = async (brand: string, model: string, version: string, year: number, km: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Gere um anúncio profissional para um ${brand} ${model} ${version}, ano ${year}, com ${km}km. Inclua: 1. Título Impactante. 2. Descrição Otimizada (Markdown). 3. Argumento de Venda rápido para WhatsApp. Foco em luxo e exclusividade para a RL IMPORTS.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titulo: { type: Type.STRING },
            descricao: { type: Type.STRING },
            whatsappPitch: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return null;
  }
};

export const getChatbotResponse = async (query: string, vehicles: any[]) => {
  const context = vehicles.map(v => `${v.brand} ${v.model} (${v.year}): R$ ${v.price}`).join(', ');
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é o assistente virtual da RL IMPORTS. Temos estes carros no estoque: ${context}. O cliente perguntou: "${query}". Responda de forma elegante, focada em converter o lead. Peça o nome e telefone dele discretamente se for a primeira interação.`,
    });
    return response.text;
  } catch (error) {
    return "Olá! Sou o assistente da RL IMPORTS. Como posso te ajudar hoje?";
  }
};
