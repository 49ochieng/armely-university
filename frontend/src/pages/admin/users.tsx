import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { adminApi } from '../../utils/api';
import {
  Users,
  Search,
  Filter,
  UserPlus,
  MoreVertical,
  Mail,
  Shield,
  GraduationCap,
  Briefcase,
  CheckCircle,
  XCircle,
  Clock,
  Edit,
  Trash2,
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'learner' | 'instructor' | 'admin';
  status: 'active' | 'inactive' | 'pending';
  joinedAt: string;
  lastLogin?: string;
  coursesCount?: number;
}

// Demo data
const demoUsers: User[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex.j@email.com', role: 'learner', status: 'active', joinedAt: '2025-08-15', lastLogin: '2 hours ago', coursesCount: 3 },
  { id: '2', name: 'Maria Garcia', email: 'maria.g@email.com', role: 'learner', status: 'active', joinedAt: '2025-09-20', lastLogin: '1 day ago', coursesCount: 2 },
  { id: '3', name: 'Dr. Sarah Chen', email: 'sarah.c@university.edu', role: 'instructor', status: 'active', joinedAt: '2025-01-10', lastLogin: '5 hours ago', coursesCount: 5 },
  { id: '4', name: 'James Wilson', email: 'james.w@email.com', role: 'learner', status: 'inactive', joinedAt: '2025-06-01', lastLogin: '1 month ago', coursesCount: 1 },
  { id: '5', name: 'Prof. Mike Brown', email: 'mike.b@university.edu', role: 'instructor', status: 'active', joinedAt: '2024-11-05', lastLogin: '3 hours ago', coursesCount: 4 },
  { id: '6', name: 'Emily Davis', email: 'emily.d@email.com', role: 'learner', status: 'pending', joinedAt: '2026-02-08', coursesCount: 0 },
  { id: '7', name: 'Admin User', email: 'admin@armely.edu', role: 'admin', status: 'active', joinedAt: '2024-01-01', lastLogin: '1 hour ago' },
];

const roleConfig = {
  learner: { icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Learner' },
  instructor: { icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-100', label: 'Instructor' },
  admin: { icon: Shield, color: 'text-red-600', bg: 'bg-red-100', label: 'Admin' },
};

const statusConfig = {
  active: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Active' },
  inactive: { icon: XCircle, color: 'text-gray-500', bg: 'bg-gray-100', label: 'Inactive' },
  pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Pending' },
};

function AdminUsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>(demoUsers);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Learners', value: users.filter(u => u.role === 'learner').length, icon: GraduationCap, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'Instructors', value: users.filter(u => u.role === 'instructor').length, icon: Briefcase, color: 'text-purple-500', bgColor: 'bg-purple-50' },
    { label: 'Pending', value: users.filter(u => u.status === 'pending').length, icon: Clock, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
  ];

  return (
    <>
      <Head>
        <title>User Management | Armely University</title>
      </Head>

      <PortalLayout title="User Management">
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-display font-bold text-armely-navy">Platform Users</h2>
              <p className="text-gray-500 text-sm">Manage all users across the platform</p>
            </div>
            <button className="btn-primary">
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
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
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                  {['all', 'learner', 'instructor', 'admin'].map((role) => (
                    <button
                      key={role}
                      onClick={() => setRoleFilter(role)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors capitalize ${
                        roleFilter === role
                          ? 'bg-white text-armely-navy shadow-sm'
                          : 'text-gray-600 hover:text-armely-navy'
                      }`}
                    >
                      {role === 'all' ? 'All Roles' : role}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                  {['all', 'active', 'inactive', 'pending'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors capitalize ${
                        statusFilter === status
                          ? 'bg-white text-armely-navy shadow-sm'
                          : 'text-gray-600 hover:text-armely-navy'
                      }`}
                    >
                      {status === 'all' ? 'All Status' : status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Users Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">User</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Role</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Joined</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Last Active</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredUsers.map((u) => {
                    const role = roleConfig[u.role];
                    const status = statusConfig[u.status];
                    const RoleIcon = role.icon;
                    return (
                      <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-armely-blue to-armely-blue-dark flex items-center justify-center text-white font-medium">
                              {u.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <p className="font-medium text-armely-navy">{u.name}</p>
                              <p className="text-sm text-gray-500">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${role.bg} ${role.color}`}>
                            <RoleIcon className="w-3 h-3" />
                            {role.label}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-500">{new Date(u.joinedAt).toLocaleDateString()}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-500">{u.lastLogin || 'Never'}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 hover:bg-gray-100 rounded-lg" title="Edit">
                              <Edit className="w-4 h-4 text-gray-500" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg" title="Email">
                              <Mail className="w-4 h-4 text-gray-500" />
                            </button>
                            <button className="p-2 hover:bg-red-50 rounded-lg" title="Delete">
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-600 mb-2">No users found</h4>
                <p className="text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(AdminUsersPage, ['admin']);
