import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth, withAuth } from '@/context/AuthContext';
import PortalLayout from '@/components/common/PortalLayout';
import { coursesApi, aiApi } from '@/utils/api';
import ReactMarkdown from 'react-markdown';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Video,
  Code,
  HelpCircle,
  FileText,
  Play,
  Pause,
  MessageSquare,
  Sparkles,
  Send,
  Loader2,
  BookOpen,
  Award,
  X,
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
}

interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: 'video' | 'lab' | 'quiz' | 'reading';
  completed: boolean;
  order: number;
  content?: string;
}

interface Navigation {
  previous: string | null;
  next: string | null;
  current: number;
  total: number;
}

const lessonTypeIcons = {
  video: Video,
  lab: Code,
  quiz: HelpCircle,
  reading: FileText,
};

// Demo lesson content for showcase
const demoContent: Record<string, string> = {
  'cf-01': `
# Introduction to Cloud Computing

Welcome to your first lesson on cloud computing! In this module, we'll explore the fundamentals that power modern digital infrastructure.

## What is Cloud Computing?

Cloud computing is the delivery of computing services—including servers, storage, databases, networking, software, analytics, and intelligence—over the Internet ("the cloud") to offer faster innovation, flexible resources, and economies of scale.

## Key Characteristics

1. **On-demand self-service**: Users can provision computing capabilities automatically without requiring human interaction.

2. **Broad network access**: Capabilities are available over the network and accessed through standard mechanisms.

3. **Resource pooling**: The provider's computing resources are pooled to serve multiple consumers using a multi-tenant model.

4. **Rapid elasticity**: Capabilities can be elastically provisioned and released to scale rapidly.

5. **Measured service**: Cloud systems automatically control and optimize resource use by leveraging a metering capability.

## Why Cloud Matters

- **Cost Efficiency**: Pay only for what you use
- **Scalability**: Scale up or down based on demand
- **Reliability**: Built-in redundancy and backup
- **Speed**: Deploy globally in minutes
- **Security**: Enterprise-grade security features

## Next Steps

In the next lesson, we'll dive deeper into the different cloud service models: IaaS, PaaS, and SaaS.
  `,
  'cf-02': `
# Cloud Service Models: IaaS, PaaS, SaaS

Understanding the three main cloud service models is crucial for choosing the right solution for your needs.

## Infrastructure as a Service (IaaS)

IaaS provides virtualized computing resources over the internet. You manage:
- Operating systems
- Applications
- Data
- Runtime

**Examples**: Azure Virtual Machines, AWS EC2, Google Compute Engine

## Platform as a Service (PaaS)

PaaS provides a platform allowing customers to develop, run, and manage applications. You manage:
- Applications
- Data

**Examples**: Azure App Service, AWS Elastic Beanstalk, Google App Engine

## Software as a Service (SaaS)

SaaS delivers software applications over the internet, on a subscription basis. The provider manages everything.

**Examples**: Microsoft 365, Salesforce, Google Workspace

## Comparison Table

| Aspect | IaaS | PaaS | SaaS |
|--------|------|------|------|
| Control | High | Medium | Low |
| Flexibility | High | Medium | Low |
| Management | More | Less | Least |
| Cost Model | Pay per use | Pay per use | Subscription |
  `,
};

function LessonPage() {
  const router = useRouter();
  const { id, lessonId } = router.query;
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [navigation, setNavigation] = useState<Navigation | null>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [showAIHelper, setShowAIHelper] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (!id || !lessonId) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await coursesApi.getLesson(id as string, lessonId as string);
        if (response.success) {
          setCourse(response.course);
          setLesson({
            ...response.lesson,
            content: demoContent[response.lesson.id] || demoContent['cf-01'],
          });
          setNavigation(response.navigation);
        }
      } catch (error) {
        console.error('Error fetching lesson:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, lessonId]);

  const handleComplete = async () => {
    if (!lesson || lesson.completed) return;
    setCompleting(true);
    try {
      await coursesApi.completeLesson(id as string, lessonId as string);
      setLesson({ ...lesson, completed: true });
    } catch (error) {
      console.error('Error completing lesson:', error);
    } finally {
      setCompleting(false);
    }
  };

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || aiLoading) return;

    setAiLoading(true);
    try {
      const response = await aiApi.tutor(aiQuestion, {
        courseId: id as string,
        lessonId: lessonId as string,
      });
      if (response.success) {
        setAiResponse(response.response);
      }
    } catch (error) {
      setAiResponse('Sorry, I encountered an error. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Head>
          <title>Loading... | Armely University</title>
        </Head>
        <PortalLayout title="Lesson">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        </PortalLayout>
      </>
    );
  }

  if (!lesson || !course) {
    return (
      <>
        <Head>
          <title>Lesson Not Found | Armely University</title>
        </Head>
        <PortalLayout title="Lesson Not Found">
          <div className="text-center py-16">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Lesson not found</h3>
            <Link href={`/learner/courses/${id}`} className="btn-primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Course
            </Link>
          </div>
        </PortalLayout>
      </>
    );
  }

  const LessonIcon = lessonTypeIcons[lesson.type] || FileText;

  return (
    <>
      <Head>
        <title>{lesson.title} | Armely University</title>
      </Head>

      <PortalLayout title={course.title}>
        <div className="space-y-6 animate-fade-in">
          {/* Navigation Header */}
          <div className="flex items-center justify-between">
            <Link
              href={`/learner/courses/${id}`}
              className="inline-flex items-center text-gray-600 hover:text-armely-blue transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Course
            </Link>
            {navigation && (
              <span className="text-sm text-gray-500">
                Lesson {navigation.current} of {navigation.total}
              </span>
            )}
          </div>

          {/* Lesson Content Card */}
          <div className="card">
            {/* Lesson Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-armely-blue/10 flex items-center justify-center flex-shrink-0">
                  <LessonIcon className="w-6 h-6 text-armely-blue" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-gray-500">Lesson {lesson.order}</span>
                    <span className="text-sm px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 capitalize">
                      {lesson.type}
                    </span>
                    {lesson.completed && (
                      <span className="text-sm px-2 py-0.5 rounded-full bg-green-100 text-green-600 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Completed
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl lg:text-2xl font-display font-bold text-armely-navy">
                    {lesson.title}
                  </h1>
                  <p className="text-gray-500 mt-1">{lesson.description}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  {lesson.duration}
                </div>
              </div>
            </div>

            {/* Video Player Placeholder (for video lessons) */}
            {lesson.type === 'video' && (
              <div className="bg-gray-900 aspect-video flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
                  <Play className="w-10 h-10 text-white ml-1" />
                </button>
              </div>
            )}

            {/* Lab Environment Placeholder */}
            {lesson.type === 'lab' && (
              <div className="bg-gray-900 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-green-400 font-mono text-sm">~/azure-lab $</span>
                  <button className="text-xs px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700">
                    Launch Lab Environment
                  </button>
                </div>
                <pre className="text-gray-300 font-mono text-sm">
                  <code>{`# Welcome to the Azure Lab Environment
# Type your commands below to get started

az login
az account show
az group create --name myResourceGroup --location eastus`}</code>
                </pre>
              </div>
            )}

            {/* Lesson Content */}
            <div className="p-6 lg:p-8">
              <div className="prose prose-lg max-w-none prose-headings:text-armely-navy prose-a:text-armely-blue">
                <ReactMarkdown>{lesson.content || ''}</ReactMarkdown>
              </div>
            </div>

            {/* Lesson Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => setShowAIHelper(true)}
                  className="btn-secondary"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Ask AI Tutor
                </button>

                <div className="flex items-center gap-3">
                  {navigation?.previous && (
                    <Link
                      href={`/learner/courses/${id}/lessons/${navigation.previous}`}
                      className="btn-secondary"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Link>
                  )}

                  {!lesson.completed ? (
                    <button
                      onClick={handleComplete}
                      disabled={completing}
                      className="btn-primary"
                    >
                      {completing ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <CheckCircle className="w-4 h-4 mr-2" />
                      )}
                      Mark Complete
                    </button>
                  ) : navigation?.next ? (
                    <Link
                      href={`/learner/courses/${id}/lessons/${navigation.next}`}
                      className="btn-primary"
                    >
                      Next Lesson
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  ) : (
                    <Link href={`/learner/courses/${id}`} className="btn-primary">
                      <Award className="w-4 h-4 mr-2" />
                      Course Complete!
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          {navigation && (
            <div className="card p-4">
              <div className="flex items-center gap-4">
                <BookOpen className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Course Progress</span>
                    <span className="font-medium text-armely-navy">
                      {Math.round((navigation.current / navigation.total) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-armely-blue rounded-full transition-all"
                      style={{ width: `${(navigation.current / navigation.total) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* AI Helper Modal */}
        {showAIHelper && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-armely-navy">AI Tutor</h3>
                    <p className="text-sm text-gray-500">Ask questions about this lesson</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAIHelper(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {aiResponse ? (
                  <div className="prose prose-sm max-w-none">
                    <ReactMarkdown>{aiResponse}</ReactMarkdown>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p>Ask a question about the lesson content</p>
                  </div>
                )}
              </div>

              <form onSubmit={handleAskAI} className="p-4 border-t border-gray-100">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    placeholder="Type your question..."
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading || !aiQuestion.trim()}
                    className="btn-primary"
                  >
                    {aiLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(LessonPage, ['learner']);
