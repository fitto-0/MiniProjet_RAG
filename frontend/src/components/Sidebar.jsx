import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle, Loader } from 'lucide-react';
import axios from 'axios';

export default function Sidebar({ onPdfUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setStatus('Vectorisation en cours...');
    const formData = new FormData();
    formData.append('pdf', file);

    try {
      const res = await axios.post('http://localhost:5000/api/pdf/upload', formData);
      setStatus('Terminé avec succès !');
      if (onPdfUploaded) onPdfUploaded(res.data.pdfId);
    } catch (err) {
      setStatus("Erreur lors de l'upload.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full lg:w-80 h-auto lg:h-full bg-neumorphic-bgDark shadow-neu-dark-flat rounded-3xl p-6 flex flex-col justify-between border border-gray-800/40"
    >
      <div>
        <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">
          Smart Business RAG
        </h2>
        
        {/* Box Upload Neumorphic */}
        <label className="flex flex-col items-center justify-center h-48 rounded-2xl cursor-pointer border border-dashed border-gray-700/50 shadow-neu-dark-pressed hover:shadow-neu-dark-flat transition-all duration-300 group">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadCloud className="w-10 h-10 text-gray-500 group-hover:text-cyan-400 transition-colors duration-300 mb-2" />
            <p className="text-sm text-gray-400 text-center px-4">
              {file ? file.name : "Glissez ou cliquez pour uploader un PDF"}
            </p>
          </div>
          <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
        </label>

        {file && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleUpload}
            className="w-full mt-4 py-3 bg-neumorphic-bgDark shadow-neu-dark-flat rounded-xl font-medium text-cyan-400 flex items-center justify-center gap-2 border border-gray-800 hover:text-cyan-300 transition-colors duration-300"
          >
            {loading ? <Loader className="w-5 h-5 animate-spin" /> : <FileText className="w-5 h-5" />}
            Analyser le Document
          </motion.button>
        )}
      </div>

      {status && (
        <div className="text-xs text-center text-gray-400 bg-gray-900/30 py-2 rounded-lg mt-4 border border-gray-800/30 flex items-center justify-center gap-2">
          {status.includes('succès') && <CheckCircle className="w-4 h-4 text-emerald-400" />}
          {status}
        </div>
      )}
    </motion.div>
  );
}