import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import {
  Users,
  Search,
  Filter,
  TrendingUp,
  Clock,
  Award,
  Mail,
  MoreVertical,
  ChevronDown,
  Star,
  BookOpen,
  CheckCircle,
} from 'lucide-react';

interface Learner {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  enrolledCourses: number;
  completedLessons: number;
  avgProgress: number;
  lastActive: string;
  status: 'active' | 'inactive' | 'at-risk';
}

// Demo data
const demoLearners: Learner[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex.j@email.com', enrolledCourses: 3, completedLessons: 24, avgProgress: 78, lastActive: '2 hours ago', status: 'active' },
  { id: '2', name: 'Maria Garcia', email: 'maria.g@email.com', enrolledCourses: 2, completedLessons: 18, avgProgress: 92, lastActive: '1 day ago', status: 'active' },
  { id: '3', name: 'James Wilson', email: 'james.w@email.com', enrolledCourses: 4, completedLessons: 31, avgProgress: 65, lastActive: '3 days ago', status: 'at-risk' },
  { id: '4', name: 'Sarah Chen', email: 'sarah.c@email.com', enrolledCourses: 2, completedLessons: 20, avgProgress: 100, lastActive: '5 hours ago', status: 'active' },
  { id: '5', name: 'Mike Brown', email: 'mike.b@email.com', enrolledCourses: 1, completedLessons: 5, avgProgress: 25, lastActive: '1 week ago', status: 'inactive' },
  { id: '6', name: 'Emily Davis', email: 'emily.d@email.com', enrolledCourses: 3, completedLessons: 28, avgProgress: 85, lastActive: '4 hours ago', status: 'active' },
];

const statusConfig = {
  active: { color: 'text-green-600', bg: 'bg-green-100', label: 'Active' },
  inactive: { color: 'text-gray-500', bg: 'bg-gray-100', label: 'Inactive' },
  'at-risk': { color: 'text-orange-600', bg: 'bg-orange-100', label: 'At Risk' },
};

function InstructorLearnersPage() {
  const { user } = useAuth();
  const [learners, setLearners] = useState<Learner[]>(demoLearners);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredLearners = learners.filter((learner) => {
    const matchesSearch = learner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          learner.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || learner.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: 'Total Learners', value: learners.length, icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Active This Week', value: learners.filter(l => l.status === 'active').length, icon: TrendingUp, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'At Risk', value: learners.filter(l => l.status === 'at-risk').length, icon: Clock, color: 'text-orange-500', bgColor: 'bg-orange-50' },
    { label: 'Avg. Progress', value: `${Math.round(learners.reduce((acc, l) => acc + l.avgProgress, 0) / learners.length)}%`, icon: Award, color: 'text-purple-500', bgColor: 'bg-purple-50' },
  ];

  return (
    <>
      <Head>
        <title>Learner Management | Armely University</title>
      </Head>

      <PortalLayout title="Learner Management">
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-display font-bold text-armely-navy">Your Learners</h2>
              <p className="text-gray-500 text-sm">Monitor and support your students' progress</p>
            </div>
            <button className="btn-secondary">
              <Mail className="w-4 h-4 mr-2" />
              Send Announcement
            </button>
          </div>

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
                  placeholder="Search learners..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                />
              </div>
              <div className="flex gap-2">
                {['all', 'active', 'at-risk', 'inactive'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                      statusFilter === status
                        ? 'bg-armely-blue text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {status === 'all' ? 'All' : status.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Learners Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Learner</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Courses</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Progress</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Last Active</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredLearners.map((learner) => {
                    const status = statusConfig[learner.status];
                    return (
                      <tr key={learner.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-armely-blue to-armely-blue-dark flex items-center justify-center text-white font-medium">
                              {learner.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <p className="font-medium text-armely-navy">{learner.name}</p>
                              <p className="text-sm text-gray-500">{learner.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-700">{learner.enrolledCourses}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  learner.avgProgress >= 80 ? 'bg-green-500' :
                                  learner.avgProgress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${learner.avgProgress}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{learner.avgProgress}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-500">{learner.lastActive}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <MoreVertical className="w-4 h-4 text-gray-500" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredLearners.length === 0 && (
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-600 mb-2">No learners found</h4>
                <p className="text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(InstructorLearnersPage, ['instructor']);
