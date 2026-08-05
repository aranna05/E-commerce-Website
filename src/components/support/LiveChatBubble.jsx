import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

export default function LiveChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hello! 👋 How can I help you today? Ask me about products, 3D views, or payments (bKash/Nagad).' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    const userText = input.toLowerCase();
    setInput('');

    // Instant bot response simulation
    setTimeout(() => {
      let botReply = "Thank you for reaching out! A representative will connect with you shortly.";
      if (userText.includes('payment') || userText.includes('bkash') || userText.includes('nagad')) {
        botReply = "We support bKash, Nagad, Rocket, Credit/Debit Card, and Cash on Delivery (COD)! You can pick your payment method during checkout.";
      } else if (userText.includes('3d') || userText.includes('viewer') || userText.includes('model')) {
        botReply = "Our 3D Product Viewer lets you rotate, zoom, and inspect products in real-time WebGL. Click 'View in 3D' on any product page!";
      } else if (userText.includes('delivery') || userText.includes('shipping')) {
        botReply = "Standard delivery in Dhaka is 24-48 hours. Outside Dhaka takes 2-3 business days. Free shipping on orders over ৳1,000!";
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'bot', text: botReply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[var(--z-toast)]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-80 sm:w-96 h-[450px] mb-4 rounded-3xl bg-[var(--bg-surface-1)] border border-[var(--border)] shadow-[var(--shadow-lg)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-[var(--brand)] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 font-display font-bold text-sm">
                <Bot size={20} /> AroBro Support Assistant
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Close live chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[var(--bg-surface-2)]/50">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[var(--brand)] text-white rounded-br-none'
                        : 'bg-[var(--bg-surface-1)] text-[var(--text-primary)] border border-[var(--border)] rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 bg-[var(--bg-surface-1)] border-t border-[var(--border)] flex gap-2">
              <input
                type="text"
                placeholder="Ask about 3D models, bKash..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] border border-[var(--border)]"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-[var(--brand)] text-white flex items-center justify-center hover:bg-[var(--brand-hover)] transition-colors"
                aria-label="Send message"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[var(--brand)] text-white flex items-center justify-center shadow-2xl hover:shadow-[var(--shadow-brand)] transition-shadow"
        aria-label="Open live chat"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
}
