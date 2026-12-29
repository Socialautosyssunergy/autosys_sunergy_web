'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Send, X, MessageCircle, ExternalLink } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { SolarAIService, type AssistantAction } from './SolarAIService';
import styles from './AIAvatar.module.css';

interface AIAvatarProps {
  className?: string;
}

interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  quickReplies?: string[];
  actions?: AssistantAction[];
}

// Free, rule-based Autosys assistant. No paid API, no sign-up, works offline
// of any AI service: answers + lead capture run entirely in the browser and
// hand off to WhatsApp (8818880540) / the enquiry form.
export default function AIAvatar({ className = '' }: AIAvatarProps) {
  const { theme } = useTheme();
  const isDay = theme === 'day';

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const serviceRef = useRef<SolarAIService | null>(null);
  if (!serviceRef.current) serviceRef.current = new SolarAIService();
  const idRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const pushAssistant = useCallback((text: string, quickReplies?: string[], actions?: AssistantAction[]) => {
    setMessages((prev) => [...prev, { id: ++idRef.current, text, isUser: false, quickReplies, actions }]);
  }, []);

  const openChat = useCallback(() => {
    setIsOpen(true);
    setMessages((prev) => {
      if (prev.length > 0) return prev;
      const welcome = serviceRef.current!.getWelcome();
      return [{ id: ++idRef.current, text: welcome.text, isUser: false, quickReplies: welcome.quickReplies, actions: welcome.actions }];
    });
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeChat();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, closeChat]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setMessages((prev) => [...prev, { id: ++idRef.current, text, isUser: true }]);
      setInput('');
      setTyping(true);
      const reply = serviceRef.current!.respond(text);
      timerRef.current = setTimeout(() => {
        setTyping(false);
        pushAssistant(reply.text, reply.quickReplies, reply.actions);
        inputRef.current?.focus();
      }, 400);
    },
    [typing, pushAssistant]
  );

  const lastAssistant = [...messages].reverse().find((m) => !m.isUser);

  return (
    <>
      {/* Floating launcher */}
      <div className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 ${className}`}>
        <div className="relative">
          <button
            ref={toggleRef}
            type="button"
            onClick={() => (isOpen ? closeChat() : openChat())}
            aria-label={isOpen ? 'Close Autosys Assistant' : 'Open Autosys Assistant chat'}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            className={`${styles['ai-avatar-container']} relative w-16 h-16 sm:w-20 sm:h-20 rounded-full shadow-xl transition-transform duration-300 overflow-hidden border-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/60 hover:scale-105 ${
              isDay ? 'border-blue-300 shadow-blue-200' : 'border-purple-400 shadow-purple-300'
            }`}
          >
            <span className="absolute inset-0 rounded-full overflow-hidden block">
              <video
                className={`w-full h-full object-cover ${videoError ? 'opacity-0' : 'opacity-100'}`}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                onError={() => setVideoError(true)}
              >
                <source src="/Autosys_sunergy_AI_Support_Avatar.mp4" type="video/mp4" />
              </video>
              {videoError && (
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-white" aria-hidden="true" />
                </span>
              )}
            </span>
          </button>
          <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full border-2 border-white bg-green-400 animate-pulse" aria-hidden="true" />
          {!isOpen && (
            <span
              className={`absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-medium shadow-lg border ${
                isDay ? 'bg-white/95 text-gray-800 border-gray-200' : 'bg-gray-800/95 text-white border-gray-600'
              }`}
            >
              Autosys Assistant
            </span>
          )}
        </div>
      </div>

      {/* Chat panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Autosys Assistant chat"
          className={`fixed z-50 right-3 left-3 bottom-24 sm:left-auto sm:right-6 sm:bottom-28 sm:w-96 flex flex-col rounded-2xl shadow-2xl border overflow-hidden ${
            isDay ? 'bg-white border-gray-200 text-gray-900' : 'bg-gray-900 border-gray-700 text-gray-100'
          }`}
          style={{ height: 'min(34rem, calc(100dvh - 8.5rem))' }}
        >
          {/* Header */}
          <div className={`flex items-center justify-between gap-3 px-4 py-3 border-b shrink-0 ${isDay ? 'border-gray-200' : 'border-gray-700'}`}>
            <div className="flex items-center gap-3 min-w-0">
              <span className={`w-10 h-10 rounded-full overflow-hidden border-2 relative shrink-0 block ${isDay ? 'border-blue-300' : 'border-purple-400'}`}>
                <video className={`w-full h-full object-cover ${videoError ? 'hidden' : 'block'}`} autoPlay loop muted playsInline aria-hidden="true" onError={() => setVideoError(true)}>
                  <source src="/Autosys_sunergy_AI_Support_Avatar.mp4" type="video/mp4" />
                </video>
                {videoError && (
                  <span className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" aria-hidden="true" />
                  </span>
                )}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-tight">Autosys Assistant</span>
                <span className={`block text-xs leading-tight ${isDay ? 'text-gray-500' : 'text-gray-400'}`}>
                  Industrial solar • Dealer supply • Free
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className={`p-2 rounded-lg shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${isDay ? 'hover:bg-gray-100' : 'hover:bg-gray-800'}`}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3" aria-live="polite" aria-label="Chat messages">
            <div className="space-y-3">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[85%]">
                    <div
                      className={`px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-line break-words ${
                        message.isUser
                          ? 'bg-blue-600 text-white rounded-br-md'
                          : isDay
                            ? 'bg-gray-100 text-gray-800 border border-gray-200 rounded-bl-md'
                            : 'bg-gray-800 text-gray-100 border border-gray-700 rounded-bl-md'
                      }`}
                    >
                      {message.text}
                    </div>
                    {message.actions && message.actions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {message.actions.map((action) => (
                          <a
                            key={action.label}
                            href={action.href}
                            {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-600 text-white hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                          >
                            {action.label}
                            {action.external && <ExternalLink className="w-3 h-3" aria-hidden="true" />}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <div className={`px-3 py-2 rounded-2xl rounded-bl-md text-sm ${isDay ? 'bg-gray-100 text-gray-500 border border-gray-200' : 'bg-gray-800 text-gray-400 border border-gray-700'}`}>
                    <span className="animate-pulse">Typing…</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Quick replies */}
          {lastAssistant?.quickReplies && lastAssistant.quickReplies.length > 0 && !typing && (
            <div className={`px-3 pt-2 pb-1 flex flex-wrap gap-1.5 shrink-0 border-t ${isDay ? 'border-gray-100' : 'border-gray-800'}`} aria-label="Quick replies">
              {lastAssistant.quickReplies.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => send(label)}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isDay
                      ? 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
                      : 'border-gray-600 bg-gray-800 text-blue-200 hover:bg-gray-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            className={`p-3 border-t shrink-0 ${isDay ? 'border-gray-200' : 'border-gray-700'}`}
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="flex items-center gap-2">
              <label htmlFor="autosys-assistant-input" className="sr-only">
                Type your question
              </label>
              <input
                id="autosys-assistant-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Sawaal likhein — Hindi / Hinglish / English"
                autoComplete="off"
                enterKeyHint="send"
                className={`flex-1 min-w-0 px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDay ? 'border-gray-300 bg-white text-gray-900 placeholder:text-gray-400' : 'border-gray-600 bg-gray-800 text-white placeholder:text-gray-400'
                }`}
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className={`p-2.5 rounded-xl shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  input.trim() && !typing ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className={`text-[11px] mt-2 text-center ${isDay ? 'text-gray-400' : 'text-gray-500'}`}>
              Price survey ke baad confirm hoti hai • Home solar: autosyssolar.com
            </p>
          </form>
        </div>
      )}
    </>
  );
}
