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
  AlertCircle,
  Plus,
  Send,
  Loader2,
  Sparkles,
  X,
  FileText,
  Calendar,
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  courseId?: string;
  courseName?: string;
  status: 'draft' | 'pending' | 'submitted' | 'reviewed' | 'approved';
  submittedAt?: string;
  grade?: string;
  feedback?: string;
}

const statusConfig = {
  draft: { icon: FileText, color: 'text-gray-500', bg: 'bg-gray-100', label: 'Draft' },
  pending: { icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100', label: 'Pending Review' },
  submitted: { icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100', label: 'Pending Review' },
  reviewed: { icon: AlertCircle, color: 'text-blue-500', bg: 'bg-blue-100', label: 'Reviewed' },
  approved: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100', label: 'Approved' },
};

function LearnerProjectsPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', content: '' });
  const [aiReview, setAiReview] = useState('');
  const [loadingAiReview, setLoadingAiReview] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectsApi.getAll();
      setProjects(response.projects || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.content) return;

    setSubmitting(true);
    try {
      await projectsApi.submit(newProject);
      setShowSubmitModal(false);
      setNewProject({ title: '', content: '' });
      setAiReview('');
      fetchProjects();
    } catch (error) {
      console.error('Error submitting project:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const getAIReview = async () => {
    if (!newProject.content) return;
    setLoadingAiReview(true);
    try {
      const response = await aiApi.reviewProject(newProject.content);
      if (response.success) {
        setAiReview(response.review);
      }
    } catch (error) {
      console.error('Error getting AI review:', error);
    } finally {
      setLoadingAiReview(false);
    }
  };

  return (
    <>
      <Head>
        <title>My Projects | Armely University</title>
      </Head>

      <PortalLayout title="My Projects">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-bold text-armely-navy">Your Projects</h2>
                <p className="text-gray-500 text-sm">Submit and track your project assignments</p>
              </div>
              <button
                onClick={() => setShowSubmitModal(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Projects', value: projects.length, icon: FileCheck, color: 'text-blue-500', bgColor: 'bg-blue-50' },
                { label: 'Pending Review', value: projects.filter(p => p.status === 'submitted').length, icon: Clock, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
                { label: 'Approved', value: projects.filter(p => p.status === 'approved').length, icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-50' },
                { label: 'Needs Revision', value: projects.filter(p => p.status === 'reviewed').length, icon: AlertCircle, color: 'text-orange-500', bgColor: 'bg-orange-50' },
              ].map((stat) => {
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

            {/* Projects List */}
            <div className="card">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-semibold text-armely-navy">All Projects</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {projects.length === 0 ? (
                  <div className="p-12 text-center">
                    <FileCheck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-600 mb-2">No projects yet</h4>
                    <p className="text-gray-400 mb-4">Start by creating your first project submission</p>
                    <button onClick={() => setShowSubmitModal(true)} className="btn-primary">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Project
                    </button>
                  </div>
                ) : (
                  projects.map((project) => {
                    const status = statusConfig[project.status as keyof typeof statusConfig] || statusConfig.draft;
                    const StatusIcon = status.icon;
                    return (
                      <div key={project.id} className="p-5 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-armely-navy">{project.title}</h4>
                            {project.courseName && (
                              <p className="text-sm text-gray-500 mt-1">{project.courseName}</p>
                            )}
                            <div className="flex items-center gap-4 mt-2">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                                <StatusIcon className="w-3 h-3" />
                                {status.label}
                              </span>
                              {project.submittedAt && (
                                <span className="flex items-center gap-1 text-xs text-gray-400">
                                  <Calendar className="w-3 h-3" />
                                  {new Date(project.submittedAt).toLocaleDateString()}
                                </span>
                              )}
                              {project.grade && (
                                <span className="text-xs font-medium text-green-600">
                                  Grade: {project.grade}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        {project.feedback && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm text-blue-800">
                              <strong>Feedback:</strong> {project.feedback}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* Submit Modal */}
        {showSubmitModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-armely-navy">Submit New Project</h3>
                <button onClick={() => setShowSubmitModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <form onSubmit={handleSubmitProject} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Title</label>
                  <input
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                    placeholder="Enter project title"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Content / Code</label>
                  <textarea
                    value={newProject.content}
                    onChange={(e) => setNewProject({ ...newProject, content: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent font-mono text-sm"
                    rows={10}
                    placeholder="Paste your code or project content here..."
                    required
                  />
                </div>

                {/* AI Review Section */}
                <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-purple-700 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Get AI Review Before Submitting
                    </span>
                    <button
                      type="button"
                      onClick={getAIReview}
                      disabled={loadingAiReview || !newProject.content}
                      className="text-sm px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
                    >
                      {loadingAiReview ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Analyze'}
                    </button>
                  </div>
                  {aiReview && (
                    <div className="prose prose-sm max-w-none text-purple-800">
                      <ReactMarkdown>{aiReview}</ReactMarkdown>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={submitting} className="btn-primary">
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <Send className="w-4 h-4 mr-2" />
                    )}
                    Submit Project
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

export default withAuth(LearnerProjectsPage, ['learner']);
