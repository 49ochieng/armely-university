import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { projectsApi, aiApi } from '../../utils/api';
import ReactMarkdown from 'react-markdown';
import {
  FileCheck,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Eye,
  MessageSquare,
  Sparkles,
  Loader2,
  X,
  Send,
  Star,
  User,
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  learnerName: string;
  learnerEmail: string;
  courseName?: string;
  content: string;
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
  submittedAt: string;
  grade?: string;
  feedback?: string;
}

// Demo data
const demoProjects: Project[] = [
  { id: '1', title: 'Azure Functions REST API', learnerName: 'Alex Johnson', learnerEmail: 'alex@email.com', courseName: 'Cloud Computing', content: 'const azure = require("@azure/functions");\n\nmodule.exports = async function (context, req) {\n  context.res = { body: "Hello World!" };\n};', status: 'pending', submittedAt: '2026-02-09T10:30:00' },
  { id: '2', title: 'Data Pipeline Design', learnerName: 'Maria Garcia', learnerEmail: 'maria@email.com', courseName: 'Data Engineering', content: 'Pipeline architecture document for ETL process...', status: 'pending', submittedAt: '2026-02-08T14:45:00' },
  { id: '3', title: 'ML Model Training', learnerName: 'James Wilson', learnerEmail: 'james@email.com', courseName: 'AI Fundamentals', content: 'import tensorflow as tf\n\nmodel = tf.keras.Sequential([...])', status: 'approved', submittedAt: '2026-02-07T09:15:00', grade: 'A', feedback: 'Excellent implementation!' },
  { id: '4', title: 'Kubernetes Deployment', learnerName: 'Sarah Chen', learnerEmail: 'sarah@email.com', courseName: 'Cloud Computing', content: 'apiVersion: apps/v1\nkind: Deployment\n...', status: 'reviewed', submittedAt: '2026-02-06T16:20:00', grade: 'B+', feedback: 'Good work, but consider adding health checks.' },
];

const statusConfig = {
  pending: { icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100', label: 'Pending Review' },
  reviewed: { icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-100', label: 'Reviewed' },
  approved: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100', label: 'Approved' },
  rejected: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-100', label: 'Rejected' },
};

function InstructorProjectsPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>(demoProjects);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [reviewData, setReviewData] = useState({ grade: '', feedback: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [aiReview, setAiReview] = useState('');
  const [loadingAiReview, setLoadingAiReview] = useState(false);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.learnerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getAIReview = async (content: string) => {
    setLoadingAiReview(true);
    try {
      const response = await aiApi.reviewProject(content);
      if (response.success) {
        setAiReview(response.review);
      }
    } catch (error) {
      console.error('Error getting AI review:', error);
    } finally {
      setLoadingAiReview(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!selectedProject || !reviewData.grade) return;
    setSubmittingReview(true);
    try {
      // In real app: await projectsApi.review(selectedProject.id, reviewData);
      setProjects(projects.map(p => 
        p.id === selectedProject.id 
          ? { ...p, status: 'approved' as const, grade: reviewData.grade, feedback: reviewData.feedback }
          : p
      ));
      setSelectedProject(null);
      setReviewData({ grade: '', feedback: '' });
      setAiReview('');
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setSubmittingReview(false);
    }
  };

  const stats = [
    { label: 'Total Submissions', value: projects.length, icon: FileCheck, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Pending Review', value: projects.filter(p => p.status === 'pending').length, icon: Clock, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
    { label: 'Approved', value: projects.filter(p => p.status === 'approved').length, icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'Avg. Grade', value: 'B+', icon: Star, color: 'text-purple-500', bgColor: 'bg-purple-50' },
  ];

  return (
    <>
      <Head>
        <title>Project Reviews | Armely University</title>
      </Head>

      <PortalLayout title="Project Reviews">
        <div className="space-y-6 animate-fade-in">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="card p-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-armely-navy">{stat.value}</p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filters */}
          <div className="card p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                />
              </div>
              <div className="flex gap-2">
                {['all', 'pending', 'reviewed', 'approved'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                      statusFilter === status
                        ? 'bg-armely-blue text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {status === 'all' ? 'All' : status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Projects List */}
          <div className="card">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-armely-navy">Project Submissions</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {filteredProjects.length === 0 ? (
                <div className="p-12 text-center">
                  <FileCheck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-600 mb-2">No projects found</h4>
                  <p className="text-gray-400">Try adjusting your search or filters</p>
                </div>
              ) : (
                filteredProjects.map((project) => {
                  const status = statusConfig[project.status];
                  const StatusIcon = status.icon;
                  return (
                    <div key={project.id} className="p-5 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-armely-navy">{project.title}</h4>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                              <StatusIcon className="w-3 h-3" />
                              {status.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {project.learnerName}
                            </span>
                            {project.courseName && (
                              <span>• {project.courseName}</span>
                            )}
                            <span>• {new Date(project.submittedAt).toLocaleDateString()}</span>
                          </div>
                          {project.grade && (
                            <div className="mt-2 flex items-center gap-2">
                              <span className="text-sm font-medium text-green-600">Grade: {project.grade}</span>
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedProject(project);
                            setReviewData({ grade: project.grade || '', feedback: project.feedback || '' });
                          }}
                          className="btn-secondary py-2 text-sm"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          {project.status === 'pending' ? 'Review' : 'View'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Review Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
                <div>
                  <h3 className="text-lg font-semibold text-armely-navy">{selectedProject.title}</h3>
                  <p className="text-sm text-gray-500">Submitted by {selectedProject.learnerName}</p>
                </div>
                <button onClick={() => setSelectedProject(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Code/Content */}
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Submission Content</h4>
                  <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">
                    {selectedProject.content}
                  </pre>
                </div>

                {/* AI Review */}
                <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-purple-700 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      AI-Assisted Review
                    </span>
                    <button
                      onClick={() => getAIReview(selectedProject.content)}
                      disabled={loadingAiReview}
                      className="text-sm px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
                    >
                      {loadingAiReview ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Get AI Review'}
                    </button>
                  </div>
                  {aiReview && (
                    <div className="prose prose-sm max-w-none text-purple-800 mt-3">
                      <ReactMarkdown>{aiReview}</ReactMarkdown>
                    </div>
                  )}
                </div>

                {/* Review Form */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                    <select
                      value={reviewData.grade}
                      onChange={(e) => setReviewData({ ...reviewData, grade: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                    >
                      <option value="">Select grade...</option>
                      <option value="A+">A+ (Exceptional)</option>
                      <option value="A">A (Excellent)</option>
                      <option value="B+">B+ (Very Good)</option>
                      <option value="B">B (Good)</option>
                      <option value="C+">C+ (Satisfactory)</option>
                      <option value="C">C (Needs Improvement)</option>
                      <option value="F">F (Resubmit Required)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Feedback</label>
                    <textarea
                      value={reviewData.feedback}
                      onChange={(e) => setReviewData({ ...reviewData, feedback: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                      rows={4}
                      placeholder="Provide constructive feedback for the learner..."
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex justify-end gap-3 sticky bottom-0 bg-white">
                <button onClick={() => setSelectedProject(null)} className="btn-secondary">
                  Cancel
                </button>
                <button
                  onClick={handleSubmitReview}
                  disabled={submittingReview || !reviewData.grade}
                  className="btn-primary"
                >
                  {submittingReview ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(InstructorProjectsPage, ['instructor']);
