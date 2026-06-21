const fs = require('fs');
const pdfParse = require('pdf-parse');
const Pdf = require('../models/Pdf');
const Chunk = require('../models/Chunk');
const { getEmbedding } = require('../services/ai.service');

// Fonction pour découper le texte en morceaux (Chunks) avec overlap
function chunkText(text, size = 1000, overlap = 200) {
    const chunks = [];
    let i = 0;
    while (i < text.length) {
        chunks.push(text.slice(i, i + size));
        i += size - overlap;
    }
    return chunks;
}

exports.uploadPdf = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "Aucun fichier fourni." });

        const dataBuffer = fs.readFileSync(req.file.path);
        const parsedPdf = await pdfParse(dataBuffer);

        const newPdf = new Pdf({
            title: req.file.originalname,
            filename: req.file.filename,
            path: req.file.path
        });
        const savedPdf = await newPdf.save();

        const chunks = chunkText(parsedPdf.text);
        const chunkDocs = [];

        for (const chunk of chunks) {
            const embedding = await getEmbedding(chunk);
            chunkDocs.push({
                pdfId: savedPdf._id,
                filename: savedPdf.title,
                text: chunk,
                embedding: embedding
            });
        }

        await Chunk.insertMany(chunkDocs);
        res.json({ message: "Fichier traité et vectorisé dans MongoDB !", pdfId: savedPdf._id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors du traitement du PDF." });
    }
};