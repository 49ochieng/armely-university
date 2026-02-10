import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { adminApi } from '../../utils/api';
import {
  Server,
  Database,
  Cloud,
  HardDrive,
  Activity,
  CheckCircle,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Zap,
} from 'lucide-react';

function SystemHealthPage() {
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchHealth = async () => {
    try {
      const response = await adminApi.getSystemHealth();
      setHealth(response.health);
    } catch (error) {
      console.error('Error fetching health:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchHealth();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Activity className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const serviceIcons: Record<string, any> = {
    'API Server': Server,
    'Database': Database,
    'AI Service': Cloud,
    'Storage': HardDrive,
    'CDN': Zap,
  };

  return (
    <>
      <Head>
        <title>System Health | Armely University</title>
      </Head>

      <PortalLayout title="System Health">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  health?.overall === 'healthy' ? 'bg-green-100' : 'bg-yellow-100'
                }`}>
                  {health?.overall === 'healthy' ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-yellow-600" />
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-armely-navy">
                    System Status: {health?.overall === 'healthy' ? 'All Systems Operational' : 'Issues Detected'}
                  </h2>
                  <p className="text-gray-500">Last updated: {new Date().toLocaleTimeString()}</p>
                </div>
              </div>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="btn-secondary"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {health?.services?.map((service: any) => {
                const Icon = serviceIcons[service.name] || Server;
                return (
                  <div
                    key={service.name}
                    className={`card p-6 border-2 ${getStatusColor(service.status)}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-gray-600" />
                        <h3 className="font-semibold text-armely-navy">{service.name}</h3>
                      </div>
                      {getStatusIcon(service.status)}
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Uptime</span>
                        <span className="font-medium text-armely-navy">{service.uptime}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            service.uptime > 99 ? 'bg-green-500' :
                            service.uptime > 95 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${service.uptime}%` }}
                        />
                      </div>
                      
                      {service.latency && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Latency</span>
                          <span className="font-medium text-armely-navy">{service.latency}ms</span>
                        </div>
                      )}
                      {service.connections && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Active Connections</span>
                          <span className="font-medium text-armely-navy">{service.connections}</span>
                        </div>
                      )}
                      {service.usage && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Usage</span>
                          <span className="font-medium text-armely-navy">
                            {service.usage}GB / {service.capacity}GB
                          </span>
                        </div>
                      )}
                      {service.requests && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Requests</span>
                          <span className="font-medium text-armely-navy">
                            {service.requests.toLocaleString()}
                          </span>
                        </div>
                      )}
                      {service.cacheHit && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Cache Hit Rate</span>
                          <span className="font-medium text-armely-navy">{service.cacheHit}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* System Metrics */}
            <div className="card p-6">
              <h3 className="text-lg font-display font-bold text-armely-navy mb-6">System Metrics</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-armely-navy">{health?.system?.avgResponseTime || 0}ms</p>
                  <p className="text-sm text-gray-500">Avg Response Time</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-armely-navy">{health?.system?.errorRate || 0}%</p>
                  <p className="text-sm text-gray-500">Error Rate</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-armely-navy">{health?.system?.activeConnections || 0}</p>
                  <p className="text-sm text-gray-500">Active Connections</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-armely-navy">{health?.system?.storageUsed || 0}GB</p>
                  <p className="text-sm text-gray-500">Storage Used</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(SystemHealthPage, ['admin']);
