const Chunk = require('../models/Chunk');
const { getEmbedding, cosineSimilarity, generateAnswer } = require('../services/ai.service');

exports.askQuestion = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) return res.status(400).json({ error: "Le message est vide." });

        const allChunks = await Chunk.find({});
        if (allChunks.length === 0) {
            return res.json({ response: "La base de données est vide. Veuillez d'abord uploader un PDF." });
        }

        const queryEmbedding = await getEmbedding(message);
        let bestChunk = null;
        let highestScore = -1;

        for (const chunk of allChunks) {
            const score = cosineSimilarity(queryEmbedding, chunk.embedding);
            if (score > highestScore) {
                highestScore = score;
                bestChunk = chunk;
            }
        }

        // Seuil de pertinence (Threshold)
        if (highestScore < 0.3) {
            return res.json({ response: "Je n'ai pas trouvé d'informations pertinentes dans les documents." });
        }

        const answer = await generateAnswer(bestChunk.text, bestChunk.filename, message);
        res.json({ response: answer });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la génération de la réponse." });
    }
};