import React, { ReactNode, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import Logo from './Logo';
import {
  Home,
  BookOpen,
  MessageSquare,
  FileCheck,
  BarChart2,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  Bell,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: any;
}

interface PortalLayoutProps {
  children: ReactNode;
  title: string;
}

const navItems: Record<string, NavItem[]> = {
  learner: [
    { label: 'Dashboard', href: '/learner', icon: Home },
    { label: 'Courses', href: '/learner/courses', icon: BookOpen },
    { label: 'AI Chat', href: '/chat', icon: MessageSquare },
    { label: 'Projects', href: '/learner/projects', icon: FileCheck },
    { label: 'Progress', href: '/learner/progress', icon: BarChart2 },
  ],
  instructor: [
    { label: 'Dashboard', href: '/instructor', icon: Home },
    { label: 'Courses', href: '/instructor/courses', icon: BookOpen },
    { label: 'AI Chat', href: '/chat', icon: MessageSquare },
    { label: 'Learners', href: '/instructor/learners', icon: Users },
    { label: 'Projects', href: '/instructor/projects', icon: FileCheck },
    { label: 'AI Tools', href: '/instructor/ai-tools', icon: Sparkles },
  ],
  admin: [
    { label: 'Dashboard', href: '/admin', icon: Home },
    { label: 'Users', href: '/admin/users', icon: Users },
    { label: 'AI Chat', href: '/chat', icon: MessageSquare },
    { label: 'Courses', href: '/admin/courses', icon: BookOpen },
    { label: 'AI Usage', href: '/admin/ai-usage', icon: Sparkles },
    { label: 'System', href: '/admin/system', icon: Settings },
  ],
};

const roleColors: Record<string, string> = {
  learner: 'from-cloud-primary to-cloud-secondary',
  instructor: 'from-data-primary to-data-secondary',
  admin: 'from-ai-primary to-ai-secondary',
};

const roleLabels: Record<string, string> = {
  learner: 'Learner Portal',
  instructor: 'Instructor Portal',
  admin: 'Admin Portal',
};

export default function PortalLayout({ children, title }: PortalLayoutProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  const items = navItems[user.role] || [];
  const gradientColor = roleColors[user.role] || roleColors.learner;

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const isActive = (href: string) => {
    if (href === `/${user.role}`) {
      return router.pathname === href;
    }
    return router.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-72 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-gray-100">
          <Logo size="md" />
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Portal Badge */}
        <div className="px-6 py-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${gradientColor} text-white text-sm font-medium`}>
            <Sparkles className="w-3.5 h-3.5" />
            {roleLabels[user.role]}
          </div>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-2">
          <ul className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      active
                        ? 'bg-armely-blue text-white shadow-lg shadow-armely-blue/25'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-armely-navy'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                    {active && <ChevronRight className="w-4 h-4 ml-auto" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-armely-blue to-armely-blue-dark flex items-center justify-center text-white font-semibold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-armely-navy truncate">
                {user.name}
              </p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-72">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-20 bg-white/80 backdrop-blur-lg border-b border-gray-200">
          <div className="h-full px-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-display font-bold text-armely-navy">
                  {title}
                </h1>
                <p className="text-sm text-gray-500">
                  Welcome back, {user.name.split(' ')[0]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="demo-badge hidden sm:flex">
                <Sparkles className="w-3 h-3 mr-1" />
                Demo Mode
              </span>
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
