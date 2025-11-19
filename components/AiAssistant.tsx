import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot, User as UserIcon } from 'lucide-react';
import { Message } from '../types';
import { sendFinancialQuery } from '../services/geminiService';
import { CURRENT_USER } from '../constants';

const AiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'welcome', role: 'model', text: `Bonjour ${CURRENT_USER.name.split(' ')[0]} ! Je suis Lumina, votre assistant financier. Comment puis-je vous aider aujourd'hui ?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await sendFinancialQuery(input);
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'model', text: aiResponseText };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      const errorMsg: Message = { id: (Date.now() + 1).toString(), role: 'model', text: "Désolé, je rencontre des difficultés pour me connecter. Veuillez réessayer." };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full pb-24 animate-fade-in">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4 px-2">
        <div className="p-2 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl shadow-md">
          <Sparkles className="text-white" size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-dark">Assistant Lumina</h2>
          <p className="text-xs text-gray-500 flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
            En ligne • Propulsé par Gemini
          </p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-2 space-y-4 mb-4 no-scrollbar">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-tr-none' 
                : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
            }`}>
              {msg.role === 'model' && (
                <div className="flex items-center space-x-2 mb-1 pb-1 border-b border-gray-100/50">
                  <Bot size={14} className="text-indigo-500" />
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">Lumina</span>
                </div>
              )}
              <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') }} />
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex items-center space-x-2">
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="relative mt-auto">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Posez une question sur vos finances..."
          className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition"
        >
          <Send size={20} />
        </button>
      </div>
      
      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="mt-4 flex space-x-2 overflow-x-auto no-scrollbar pb-2">
          {["Dépenses ce mois ?", "Mon dernier resto ?", "Solde actuel"].map((s, i) => (
            <button 
              key={i}
              onClick={() => setInput(s)}
              className="whitespace-nowrap px-3 py-1.5 bg-indigo-50 text-primary text-xs font-medium rounded-lg border border-indigo-100"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiAssistant;
