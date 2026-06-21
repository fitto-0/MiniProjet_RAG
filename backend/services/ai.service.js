const { GoogleGenerativeAI } = require('@google/generative-ai');
const Groq = require('groq-sdk');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// 1. Générer le vecteur (Embedding) via Gemini
async function getEmbedding(text) {
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent(text);
    return result.embedding.values;
}

// 2. Générer la réponse ultra-rapide via Groq (Llama 3.3)
async function generateAnswer(context, filename, question) {
    const chatCompletion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `Tu es un assistant IA professionnel. Tu dois répondre à la question de l'utilisateur UNIQUEMENT en te basant sur le contexte extrait du document [${filename}] fourni. Si la réponse n'est pas dans le contexte, dis poliment que l'information n'est pas disponible dans le document.`
            },
            {
                role: "user",
                content: `Contexte :\n"""\n${context}\n"""\n\nQuestion : ${question}\nRéponse en français :`
            }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.2,
    });

    return chatCompletion.choices[0].message.content;
}

// 3. Calcul de similarité sémantique (Cosine Similarity)
function cosineSimilarity(vecA, vecB) {
    let dotProduct = 0, normA = 0, normB = 0;
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

module.exports = { getEmbedding, generateAnswer, cosineSimilarity };