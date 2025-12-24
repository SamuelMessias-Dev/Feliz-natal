
import { GoogleGenAI } from "@google/genai";

export const generateChristmasMessage = async (): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Crie uma mensagem curta de Feliz Natal, com tom acolhedor e simples, inspirada em versículos bíblicos sobre o nascimento de Jesus, amor, esperança e paz. 
  Regras restritas:
  - Linguagem clara e acessível (sem palavras difíceis)
  - No máximo 3 parágrafos curtos
  - Inclua pelo menos um versículo bíblico com referência (ex: Mateus 1:23)
  - Tom humano, familiar e respeitoso
  - Não use linguagem rebuscada
  - Não mencione ser uma IA ou assistente digital
  - A mensagem deve ser adequada para enviar para amigos e família via WhatsApp ou cartão.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Não foi possível gerar a mensagem.");
    return text.trim();
  } catch (error) {
    console.error("Erro ao gerar mensagem:", error);
    throw error;
  }
};
