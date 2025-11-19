import { GoogleGenAI } from "@google/genai";
import { TRANSACTIONS, CURRENT_USER } from "../constants";

// Initialize the Gemini client
// Note: API key is assumed to be in process.env.API_KEY per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Sends a message to the Gemini model with the context of the user's financial data.
 */
export const sendFinancialQuery = async (userMessage: string): Promise<string> => {
  try {
    // Construct a context-aware prompt
    const context = `
      Tu es "Lumina", un assistant financier personnel intelligent pour l'application bancaire Lumina Pay.
      
      Voici les données de l'utilisateur actuel :
      Nom: ${CURRENT_USER.name}
      Solde Actuel: ${CURRENT_USER.balance} ${CURRENT_USER.currency}
      
      Voici l'historique récent des transactions (format JSON) :
      ${JSON.stringify(TRANSACTIONS)}
      
      Instructions :
      1. Réponds aux questions de l'utilisateur de manière concise, amicale et utile.
      2. Si l'utilisateur demande des totaux (ex: "combien j'ai dépensé en courses ?"), calcule-les précisément à partir des données JSON ci-dessus.
      3. Utilise le vouvoiement ou le tutoiement de manière professionnelle mais chaleureuse (style Fintech moderne).
      4. Formate tes réponses avec du Markdown simple si nécessaire (gras, listes).
      5. La devise est l'Euro (€).
      
      Question de l'utilisateur : "${userMessage}"
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: context,
    });

    return response.text || "Désolé, je n'ai pas pu analyser cette demande.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Une erreur est survenue lors de la consultation de votre assistant financier. Veuillez réessayer plus tard.";
  }
};
