import React, { useState, useRef, useEffect } from 'react';
import Head from 'next/head';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { aiApi } from '../../utils/api';
import ReactMarkdown from 'react-markdown';
import {
  Send,
  Sparkles,
  User,
  Loader2,
  RefreshCw,
  Lightbulb,
  BookOpen,
  Code,
  HelpCircle,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  { icon: BookOpen, text: 'Explain cloud computing fundamentals' },
  { icon: Code, text: 'How do Azure Functions work?' },
  { icon: Lightbulb, text: 'What is the difference between IaaS and PaaS?' },
  { icon: HelpCircle, text: 'Help me understand machine learning basics' },
];

function AITutorPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Format history for API
      const history = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await aiApi.tutor(userMessage.content, { history });

      if (response.success) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.response,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(response.error || 'Failed to get response');
      }
    } catch (error: any) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSuggestionClick = (text: string) => {
    setInput(text);
    inputRef.current?.focus();
  };

  const clearChat = () => {
    setMessages([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <>
      <Head>
        <title>AI Tutor | Armely University</title>
      </Head>

      <PortalLayout title="AI Tutor">
        <div className="h-[calc(100vh-180px)] flex flex-col">
          {/* Chat Container */}
          <div className="flex-1 flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ai-primary to-ai-secondary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-armely-navy">AI Tutor</h3>
                  <p className="text-xs text-gray-500">Powered by Azure OpenAI</p>
                </div>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={clearChat}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-500 hover:text-armely-blue hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  New Chat
                </button>
              )}
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-ai-primary/20 to-ai-secondary/20 flex items-center justify-center mb-6">
                    <Sparkles className="w-10 h-10 text-ai-primary" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-armely-navy mb-2">
                    How can I help you learn today?
                  </h3>
                  <p className="text-gray-500 mb-8 max-w-md">
                    Ask me anything about Cloud, Data, or AI technologies. I'm here to explain concepts, answer questions, and help you succeed.
                  </p>

                  {/* Suggested Questions */}
                  <div className="grid grid-cols-2 gap-3 max-w-xl">
                    {suggestedQuestions.map((q, i) => {
                      const Icon = q.icon;
                      return (
                        <button
                          key={i}
                          onClick={() => handleSuggestionClick(q.text)}
                          className="flex items-center gap-3 p-4 text-left rounded-xl border border-gray-200 hover:border-ai-primary/50 hover:bg-ai-primary/5 transition-all group"
                        >
                          <Icon className="w-5 h-5 text-gray-400 group-hover:text-ai-primary" />
                          <span className="text-sm text-gray-600 group-hover:text-armely-navy">
                            {q.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-4 ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ai-primary to-ai-secondary flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                      )}
                      
                      <div
                        className={`max-w-[70%] rounded-2xl px-5 py-3 ${
                          message.role === 'user'
                            ? 'bg-armely-blue text-white rounded-tr-none'
                            : 'bg-gray-100 text-gray-800 rounded-tl-none'
                        }`}
                      >
                        {message.role === 'assistant' ? (
                          <div className="prose-armely prose-sm">
                            <ReactMarkdown>{message.content}</ReactMarkdown>
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap">{message.content}</p>
                        )}
                      </div>

                      {message.role === 'user' && (
                        <div className="w-8 h-8 rounded-lg bg-armely-navy flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  ))}

                  {isLoading && (
                    <div className="flex gap-4 justify-start">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ai-primary to-ai-secondary flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-gray-100 rounded-2xl rounded-tl-none px-5 py-3">
                        <div className="flex items-center gap-2 text-gray-500">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span className="text-sm">Thinking...</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-100">
              <form onSubmit={handleSubmit} className="relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask your question..."
                  className="w-full px-5 py-4 pr-14 rounded-xl border border-gray-200 focus:border-ai-primary focus:ring-2 focus:ring-ai-primary/20 resize-none transition-all"
                  rows={2}
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-3 bottom-3 p-2.5 rounded-lg bg-ai-primary text-white hover:bg-ai-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </form>
              <p className="text-xs text-gray-400 text-center mt-2">
                AI responses are generated by Azure OpenAI and may not always be accurate.
              </p>
            </div>
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(AITutorPage, ['learner']);
