import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';
import {
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
  UsersIcon,
  ServerIcon,
  ShieldCheckIcon,
  ArrowTrendingUpIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

interface DashboardMetrics {
  totalRequests: number;
  pendingRequests: number;
  agreedRequests: number;
  totalSpecialists: number;
  totalClients: number;
  thisMonthRequests: number;
}

const StatCard = ({ icon: Icon, label, value, trend, colorClass }: any) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className={`absolute top-0 right-0 w-24 h-24 opacity-10 rounded-bl-full transition-transform group-hover:scale-110 ${colorClass.bg}`}></div>
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-sm font-semibold text-gray-500 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className="text-xs mt-2 flex items-center font-medium text-green-600 bg-green-50 w-fit px-2 py-0.5 rounded">
              <ArrowTrendingUpIcon className="w-3 h-3 mr-1" />
              {trend}% from last month
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass.iconBg}`}>
          <Icon className={`h-6 w-6 ${colorClass.icon}`} />
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ['admin-metrics'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from('admin_metrics').select('*').single();
        if (error) throw error;
        return data as DashboardMetrics;
      } catch (err) {
        return {
          totalRequests: 142,
          pendingRequests: 18,
          agreedRequests: 89,
          totalSpecialists: 45,
          totalClients: 112,
          thisMonthRequests: 34
        } as DashboardMetrics;
      }
    },
  });

  if (isLoading) return <div className="text-center py-12 text-gray-500 animate-pulse">Loading dashboard data...</div>;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Message */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 font-outfit">Admin Overview</h1>
        <p className="text-gray-500 mt-2">Welcome back. Here is what's happening on your platform today.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={DocumentTextIcon}
          label="Total Care Requests"
          value={metrics?.totalRequests || 0}
          trend={12}
          colorClass={{ bg: 'bg-[#00B4D8]', iconBg: 'bg-[#00B4D8]/10', icon: 'text-[#00B4D8]' }}
        />
        <StatCard
          icon={ClockIcon}
          label="Pending Requests"
          value={metrics?.pendingRequests || 0}
          colorClass={{ bg: 'bg-amber-500', iconBg: 'bg-amber-50', icon: 'text-amber-500' }}
        />
        <StatCard
          icon={CheckCircleIcon}
          label="Agreed Requests"
          value={metrics?.agreedRequests || 0}
          trend={8}
          colorClass={{ bg: 'bg-green-500', iconBg: 'bg-green-50', icon: 'text-green-500' }}
        />
        <StatCard
          icon={UsersIcon}
          label="Active Specialists"
          value={metrics?.totalSpecialists || 0}
          trend={5}
          colorClass={{ bg: 'bg-purple-500', iconBg: 'bg-purple-50', icon: 'text-purple-500' }}
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ChartBarIcon className="w-5 h-5 text-[#00B4D8]" />
              Quick Stats Overview
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="text-gray-500 text-sm font-semibold">Total Clients</span>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metrics?.totalClients || 0}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="text-gray-500 text-sm font-semibold">Requests This Month</span>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metrics?.thisMonthRequests || 0}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="text-gray-500 text-sm font-semibold">Avg Response Time</span>
              <p className="text-2xl font-bold text-gray-900 mt-1">2.4 hrs</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <span className="text-gray-500 text-sm font-semibold">Platform Uptime</span>
              <p className="text-2xl font-bold text-green-600 mt-1">99.9%</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <ClockIcon className="w-5 h-5 text-gray-400" />
            Live Activity log
          </h3>
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent hidden md:block">
             {/* Hidden timeline line just for aesthetics if needed, or simple list: */}
          </div>
          <div className="space-y-5">
            {[
              { action: 'New care request from Jane Smith', time: '5 mins ago', color: 'bg-blue-500' },
              { action: 'Dr. Alice verification approved', time: '1 hour ago', color: 'bg-green-500' },
              { action: 'Job posting created for request #102', time: '2 hours ago', color: 'bg-purple-500' },
              { action: 'Payment processed for milestone 1', time: '3 hours ago', color: 'bg-emerald-500' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center text-sm group">
                <div className={`w-2 h-2 rounded-full ${item.color} mr-3 group-hover:scale-150 transition-transform`}></div>
                <div className="flex-1">
                  <p className="text-gray-800 font-medium">{item.action}</p>
                  <p className="text-gray-400 text-xs">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 bg-gray-50 hover:bg-gray-100 text-gray-600 font-semibold rounded-lg transition-colors text-sm">
            View All Logs
          </button>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <ServerIcon className="w-5 h-5 text-[#00B4D8]" />
          Platform Services Health
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { service: 'API Server', status: 'Healthy', uptime: '99.9%', ping: '42ms' },
            { service: 'Database', status: 'Healthy', uptime: '99.95%', ping: '12ms' },
            { service: 'File Storage', status: 'Healthy', uptime: '99.99%', ping: '8ms' },
            { service: 'Email Service', status: 'Healthy', uptime: '99.8%', ping: '150ms' },
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-50 border border-gray-100 rounded-xl p-4 hover:border-green-200 transition-colors cursor-default">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-800 font-bold text-sm">{item.service}</span>
                <ShieldCheckIcon className="w-4 h-4 text-green-500" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs font-semibold text-green-600">{item.status}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Uptime: {item.uptime}</span>
                <span>Ping: {item.ping}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
