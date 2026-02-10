import React, { useState, useRef, useEffect } from 'react';
import Head from 'next/head';
import { useAuth, withAuth } from '../context/AuthContext';
import PortalLayout from '../components/common/PortalLayout';
import { aiApi } from '../utils/api';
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
  MessageSquare,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  { icon: BookOpen, text: 'Explain cloud computing concepts' },
  { icon: Code, text: 'Help me with Azure Functions' },
  { icon: Lightbulb, text: 'What is machine learning?' },
  { icon: HelpCircle, text: 'Best practices for data pipelines' },
];

function ChatPage() {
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

  useEffect(() => {
    // Add welcome message
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        role: 'assistant',
        content: `Hello ${user?.name || 'there'}! 👋\n\nI'm your AI assistant powered by Azure OpenAI. I'm here to help you with:\n\n- 🌐 **Cloud Computing** - Azure, AWS, cloud architecture\n- 📊 **Data Engineering** - Databases, pipelines, analytics\n- 🤖 **AI & Machine Learning** - Models, training, deployment\n\nFeel free to ask me anything!`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [user]);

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
      const history = messages
        .filter((m) => m.id !== 'welcome') // Exclude welcome message
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const response = await aiApi.chat(userMessage.content, history);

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
        content: `Sorry, I encountered an error: ${error.message || 'Please try again.'}`,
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
    // Re-add welcome message
    const welcomeMessage: Message = {
      id: 'welcome',
      role: 'assistant',
      content: `Hello ${user?.name || 'there'}! 👋\n\nI'm your AI assistant powered by Azure OpenAI. Ready to help you learn!`,
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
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
        <title>AI Chat Assistant | Armely University</title>
      </Head>

      <PortalLayout title="AI Chat Assistant">
        <div className="h-[calc(100vh-180px)] flex flex-col">
          {/* Chat Container */}
          <div className="flex-1 flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-purple-50 to-blue-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-armely-navy">AI Chat Assistant</h3>
                  <p className="text-xs text-gray-500">Powered by Azure OpenAI GPT-4</p>
                </div>
              </div>
              <button
                onClick={clearChat}
                className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-armely-blue hover:bg-white rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                New Chat
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
              {messages.length <= 1 && (
                <div className="flex flex-col items-center justify-center py-8">
                  <div className="grid grid-cols-2 gap-3 max-w-2xl mt-4">
                    {suggestedQuestions.map((q, i) => {
                      const Icon = q.icon;
                      return (
                        <button
                          key={i}
                          onClick={() => handleSuggestionClick(q.text)}
                          className="flex items-center gap-3 p-4 text-left rounded-xl bg-white border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all group"
                        >
                          <Icon className="w-5 h-5 text-gray-400 group-hover:text-purple-600" />
                          <span className="text-sm text-gray-600 group-hover:text-armely-navy">
                            {q.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-md">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-sm ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-armely-blue to-armely-blue-dark text-white rounded-tr-sm'
                        : 'bg-white text-gray-800 rounded-tl-sm border border-gray-100'
                    }`}
                  >
                    {message.role === 'assistant' ? (
                      <div className="prose prose-sm max-w-none prose-headings:text-armely-navy prose-a:text-armely-blue prose-code:bg-gray-100 prose-code:text-purple-600 prose-code:px-1 prose-code:py-0.5 prose-code:rounded">
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    )}
                    <p className="text-xs mt-2 opacity-60">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>

                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-armely-navy flex items-center justify-center flex-shrink-0 shadow-md">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-md">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-sm px-5 py-3 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <form onSubmit={handleSubmit} className="relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
                  className="w-full px-5 py-4 pr-14 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 resize-none transition-all"
                  rows={2}
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-3 bottom-3 p-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </form>
              <p className="text-xs text-gray-400 text-center mt-2">
                AI responses are generated by Azure OpenAI and may contain errors. Always verify important information.
              </p>
            </div>
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(ChatPage, ['learner', 'instructor', 'admin']);
