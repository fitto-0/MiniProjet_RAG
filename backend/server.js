const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const pdfRoutes = require('./routes/pdf.routes');
const chatRoutes = require('./routes/chat.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Connexion BDD MongoDB Local
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("💾 Connecté à MongoDB avec succès !"))
    .catch(err => console.error("❌ Erreur de connexion MongoDB:", err));

// Les Points d'accès API
app.use('/api/pdf', pdfRoutes);
app.use('/api/chat', chatRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur backend en ligne sur le port ${PORT}`));