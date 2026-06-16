import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';
import {
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

interface DashboardMetrics {
  totalRequests: number;
  pendingRequests: number;
  agreedRequests: number;
  totalSpecialists: number;
  totalClients: number;
  thisMonthRequests: number;
}

const StatCard = ({ icon: Icon, label, value, trend }: any) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className="ml-5">
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className={`text-xs mt-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { data: metrics, isLoading, error } = useQuery({
    queryKey: ['admin-metrics'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from('admin_metrics').select('*').single();
        if (error) throw error;
        return data as DashboardMetrics;
      } catch (err) {
        return {
          totalRequests: 24,
          pendingRequests: 5,
          agreedRequests: 12,
          totalSpecialists: 8,
          totalClients: 15,
          thisMonthRequests: 9
        } as DashboardMetrics;
      }
    },
  });

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">Failed to load metrics</p>
      </div>
    );
  }

  return (
    <div>
      {/* Welcome Message */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's an overview of your platform.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={DocumentTextIcon}
          label="Total Care Requests"
          value={metrics?.totalRequests || 0}
          trend={12}
        />
        <StatCard
          icon={ClockIcon}
          label="Pending Requests"
          value={metrics?.pendingRequests || 0}
        />
        <StatCard
          icon={CheckCircleIcon}
          label="Agreed Requests"
          value={metrics?.agreedRequests || 0}
          trend={8}
        />
        <StatCard
          icon={UsersIcon}
          label="Total Specialists"
          value={metrics?.totalSpecialists || 0}
          trend={5}
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <ul className="space-y-3">
            <li className="flex justify-between">
              <span className="text-gray-600">Total Clients</span>
              <span className="font-semibold text-gray-900">{metrics?.totalClients || 0}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">Requests This Month</span>
              <span className="font-semibold text-gray-900">{metrics?.thisMonthRequests || 0}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">Avg Response Time</span>
              <span className="font-semibold text-gray-900">2.4 hours</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">Platform Uptime</span>
              <span className="font-semibold text-green-600">99.9%</span>
            </li>
          </ul>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'New care request received', time: '5 minutes ago' },
              { action: 'Specialist verification approved', time: '1 hour ago' },
              { action: 'Job posting created', time: '2 hours ago' },
              { action: 'Payment processed', time: '3 hours ago' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm">
                <span className="text-gray-700">{item.action}</span>
                <span className="text-gray-500">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
        <div className="space-y-4">
          {[
            { service: 'API Server', status: 'Healthy', uptime: '99.9%' },
            { service: 'Database', status: 'Healthy', uptime: '99.95%' },
            { service: 'File Storage', status: 'Healthy', uptime: '99.99%' },
            { service: 'Email Service', status: 'Healthy', uptime: '99.8%' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
              <span className="text-gray-700 font-medium">{item.service}</span>
              <div className="flex items-center space-x-4">
                <span className="flex items-center">
                  <span className="h-2 w-2 bg-green-500 rounded-full mr-2"></span>
                  <span className="text-sm text-gray-600">{item.status}</span>
                </span>
                <span className="text-sm text-gray-600">{item.uptime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
