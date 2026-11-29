import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Bot, Sparkles, X } from 'lucide-react';
import {
  AI_QUICK_PROMPTS,
  answerRecruiterQuestion,
  PORTFOLIO_DATA,
} from '../data/portfolio';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

/**
 * Floating bottom-right "Ask AI" recruiter assistant popover,
 * grounded strictly in Rakib's resume without requiring an external API key.
 */
export function AskAIWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const submitQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: answerRecruiterQuestion(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[27rem] w-[calc(100vw-2.5rem)] max-w-[23rem] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e12]/95 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white text-black font-bold text-xs">
                  R.
                </span>
                <div>
                  <p className="text-xs font-bold text-white">
                    {PORTFOLIO_DATA.brand.shortName.replace('.', '')}&apos;s Assistant
                  </p>
                  <p className="text-[10px] text-zinc-400">
                    Projects, skills &amp; experience
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask AI assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col justify-between">
                  <div className="pt-4">
                    <h3 className="text-xl font-extrabold tracking-tight leading-snug text-white">
                      Get to know
                      <br />
                      Rakib&apos;s work.
                    </h3>
                    <p className="mt-2 text-xs text-zinc-400">
                      Instant answers from Rakib&apos;s resume for recruiters and hiring teams.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {AI_QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => submitQuestion(prompt)}
                        className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white hover:text-black transition-colors text-left"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-white text-black font-medium'
                          : 'border border-white/10 bg-[#17171c] text-zinc-200'
                      }`}
                    >
                      {msg.text.split('**').map((part, i) =>
                        i % 2 === 1 ? (
                          <strong key={i} className="font-semibold text-white">
                            {part}
                          </strong>
                        ) : (
                          <span key={i}>{part}</span>
                        )
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/10 bg-[#0b0b0e] p-3"
            >
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#15151a] px-3 py-1.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Rakib..."
                  className="flex-1 bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black hover:bg-zinc-200 transition-colors"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-center font-mono text-[9px] text-zinc-500">
                Grounded in Rakib&apos;s resume • Always accurate
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#141418]/90 px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md hover:border-white/40 hover:bg-white hover:text-black transition-all"
      >
        {open ? <Bot className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
        <span>Ask AI</span>
      </button>
    </div>
  );
}
