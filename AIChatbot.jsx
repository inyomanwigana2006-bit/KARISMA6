const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Halo! Saya KARISMA Assistant 🔥 Ada yang bisa saya bantu tentang KARISMA 6? Tanyakan tentang pendaftaran, kompetisi, timeline, pembayaran, atau apapun!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const result = await db.integrations.Core.InvokeLLM({
      prompt: `Kamu adalah KARISMA Assistant, asisten AI resmi untuk acara KARISMA 6 (Karya, Inovasi, dan Prestasi Mahasiswa 6) yang diselenggarakan oleh HMJ SSP Universitas Pendidikan Ganesha (Undiksha), Singaraja, Bali.

Info penting:
- Pendaftaran: 1 Juli - 15 September 2025
- Pengumpulan Karya: 16-30 September 2025
- Seleksi: 1-15 Oktober 2025
- Final: 20 Oktober 2025
- Awarding Night: 25 Oktober 2025
- Kategori: Essay Ilmiah, Poster Ilmiah, Film Pendek, Fotografi, Infografis, Web Design, App Development, Data Science, UI/UX Design, Business Plan
- Biaya: Rp 50.000 - Rp 100.000 per tim
- Pembayaran: QRIS, Transfer Bank, E-Wallet
- Hadiah: Rp 10.000.000+ per kategori
- Peserta: Mahasiswa D3/D4/S1 aktif seluruh Indonesia
- Semua peserta mendapat e-certificate
- Website: karisma6.undiksha.ac.id

Jawab pertanyaan berikut dengan ramah, informatif, dan dalam Bahasa Indonesia. Gunakan emoji yang relevan.

Pertanyaan user: ${userMsg}`,
    });

    setMessages(prev => [...prev, { role: 'assistant', content: result }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg glow-primary hover:scale-110 transition-transform"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <img
            src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/b131cb5fa_MASKOTKARISMA.png"
            alt="KARISMA"
            className="w-10 h-10 object-contain"
          />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[90vw] max-w-[380px] h-[500px] rounded-2xl overflow-hidden glass border border-primary/20 flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary/20 to-accent/20 border-b border-border/30 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex items-center justify-center">
                <img
                  src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/b131cb5fa_MASKOTKARISMA.png"
                  alt="Maskot KARISMA"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground text-sm">KARISMA Assistant</h3>
                <p className="text-xs text-muted-foreground">Siap membantu kamu!</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-body ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-primary to-accent text-white rounded-br-md'
                      : 'bg-muted text-foreground rounded-bl-md'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border/30 flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ketik pertanyaan..."
                className="bg-muted border-none text-sm font-body"
              />
              <Button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                size="icon"
                className="bg-gradient-to-r from-primary to-accent text-white shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}