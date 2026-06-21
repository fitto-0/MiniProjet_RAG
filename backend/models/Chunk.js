const mongoose = require('mongoose');

const ChunkSchema = new mongoose.Schema({
    pdfId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pdf', required: true },
    filename: { type: String, required: true },
    text: { type: String, required: true },
    embedding: { type: [Number], required: true }
});

module.exports = mongoose.model('Chunk', ChunkSchema);