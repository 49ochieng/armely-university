import React, { useState } from 'react';
import Head from 'next/head';
import { withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { aiApi } from '../../utils/api';
import ReactMarkdown from 'react-markdown';
import {
  Sparkles,
  FileText,
  HelpCircle,
  ListChecks,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';

const contentTypes = [
  { id: 'lesson', label: 'Lesson Outline', icon: FileText, description: 'Generate a structured lesson plan' },
  { id: 'quiz', label: 'Quiz Questions', icon: HelpCircle, description: 'Create assessment questions' },
  { id: 'assessment', label: 'Practical Exercise', icon: ListChecks, description: 'Design hands-on activities' },
];

function AIToolsPage() {
  const [selectedType, setSelectedType] = useState('lesson');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setResult('');
    
    try {
      const response = await aiApi.generateContent(prompt, selectedType);
      if (response.success) {
        setResult(response.content);
      }
    } catch (error) {
      console.error('Error generating content:', error);
      setResult('Error generating content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Head>
        <title>AI Tools | Armely University</title>
      </Head>

      <PortalLayout title="AI Content Tools">
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ai-primary to-ai-secondary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-armely-navy">AI Content Generator</h2>
              <p className="text-gray-500">Generate educational content with Azure OpenAI</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Input Panel */}
            <div className="card p-6 space-y-6">
              {/* Content Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Content Type</label>
                <div className="grid grid-cols-3 gap-3">
                  {contentTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`p-4 rounded-xl border-2 transition-all text-left ${
                          selectedType === type.id
                            ? 'border-ai-primary bg-ai-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-2 ${selectedType === type.id ? 'text-ai-primary' : 'text-gray-400'}`} />
                        <p className={`font-medium text-sm ${selectedType === type.id ? 'text-ai-primary' : 'text-gray-700'}`}>
                          {type.label}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Topic Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Topic or Request</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={
                    selectedType === 'lesson' 
                      ? 'e.g., Introduction to Azure Virtual Machines for beginners'
                      : selectedType === 'quiz'
                      ? 'e.g., Machine Learning fundamentals - supervised vs unsupervised learning'
                      : 'e.g., Build a REST API using Azure Functions'
                  }
                  className="input min-h-[150px]"
                />
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="btn-primary w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Content
                  </>
                )}
              </button>

              {/* Example Prompts */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Example prompts:</p>
                <div className="space-y-2">
                  {[
                    'Azure Kubernetes Service deployment strategies',
                    'Data pipeline design patterns with Azure Synapse',
                    'Prompt engineering for Azure OpenAI applications',
                  ].map((example, i) => (
                    <button
                      key={i}
                      onClick={() => setPrompt(example)}
                      className="block w-full text-left text-sm text-gray-500 hover:text-armely-blue p-2 rounded hover:bg-gray-50 transition-colors"
                    >
                      → {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output Panel */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-armely-navy">Generated Content</h3>
                {result && (
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-500 hover:text-armely-blue hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-green-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>

              {result ? (
                <div className="prose-armely prose-sm max-h-[500px] overflow-y-auto">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              ) : (
                <div className="h-[400px] flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-50" />
                    <p>Generated content will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(AIToolsPage, ['instructor']);
