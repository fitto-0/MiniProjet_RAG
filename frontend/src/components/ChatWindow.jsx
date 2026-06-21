import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import axios from 'axios';

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/chat', { message: input });
      setMessages((prev) => [...prev, { role: 'bot', text: res.data.response }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'bot', text: "Désolé, une erreur est survenue." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 h-[500px] lg:h-full bg-neumorphic-bgDark shadow-neu-dark-flat rounded-3xl p-4 lg:p-6 flex flex-col justify-between border border-gray-800/40">
      
      {/* Zone des Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <Sparkles className="w-12 h-12 text-cyan-500/50 mb-3 animate-pulse" />
            <p className="text-sm font-medium">Posez une question sur le document analysé.</p>
          </div>
        )}
        
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'bot' && (
                <div className="p-2 h-9 w-9 bg-neumorphic-bgDark shadow-neu-dark-flat rounded-full border border-gray-800 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-cyan-400" />
                </div>
              )}
              
              <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-neumorphic-bgDark shadow-neu-dark-pressed text-cyan-400 border border-cyan-500/10' 
                  : 'bg-neumorphic-bgDark shadow-neu-dark-flat text-gray-300 border border-gray-800/60'
              }`}>
                {msg.text}
              </div>

              {msg.role === 'user' && (
                <div className="p-2 h-9 w-9 bg-neumorphic-bgDark shadow-neu-dark-flat rounded-full border border-gray-800 flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex gap-3 justify-start items-center">
            <div className="p-2 h-9 w-9 bg-neumorphic-bgDark shadow-neu-dark-flat rounded-full border border-gray-800 flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400 animate-bounce" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-neumorphic-bgDark shadow-neu-dark-pressed text-xs text-gray-500 flex gap-1 items-center">
              L'IA réfléchit <span className="animate-pulse">...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Neumorphic Bar */}
      <form onSubmit={handleSend} className="mt-4 flex gap-3 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Posez votre question ici..."
          className="flex-1 bg-neumorphic-bgDark shadow-neu-dark-pressed rounded-xl px-5 py-3.5 text-sm text-gray-200 placeholder-gray-600 outline-none border border-transparent focus:border-cyan-500/20 transition-all duration-300"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="p-3.5 bg-neumorphic-bgDark shadow-neu-dark-flat rounded-xl border border-gray-800/80 text-cyan-400 hover:text-cyan-300"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </form>

    </div>
  );
}