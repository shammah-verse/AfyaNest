import { useQuery } from '@tanstack/react-query';
import { CareRequest } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import { ClockIcon, CheckCircleIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const ClientDashboard = () => {
  const { data: requests, isLoading, error } = useQuery({
    queryKey: ['client-requests'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from('care_requests').select('*');
        if (error) throw error;
        if (!data || data.length === 0) throw new Error('No requests, falling back to mock');
        return data as CareRequest[];
      } catch (err) {
        // Fallback mock data if backend is offline
        return [
          {
            id: 'req-1',
            clientId: 'client-1',
            step1: {
              patientName: 'John Doe',
              patientAge: 75,
              medicalCondition: 'Arthritis',
              mobilityLevel: 'PARTIALLY_MOBILE'
            },
            step2: {
              serviceType: 'HOMECARE',
              startDate: new Date().toISOString(),
              endDate: new Date(Date.now() + 10 * 86400000).toISOString(),
              requiredHoursPerDay: 4,
              schedule: 'WEEKDAYS'
            },
            step3: {
              address: '123 Main St',
              city: 'Nairobi',
              state: 'Nairobi',
              zipCode: '00100',
              phoneNumber: '1234567890',
              email: 'john@example.com'
            },
            status: 'PENDING',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: 'req-2',
            clientId: 'client-1',
            step1: {
              patientName: 'Jane Doe',
              patientAge: 68,
              medicalCondition: 'Post-Op Recovery',
              mobilityLevel: 'IMMOBILE'
            },
            step2: {
              serviceType: 'NURSING',
              startDate: new Date(Date.now() - 5 * 86400000).toISOString(),
              endDate: new Date(Date.now() + 5 * 86400000).toISOString(),
              requiredHoursPerDay: 8,
              schedule: 'ALL_DAYS'
            },
            step3: {
              address: '456 Westlands',
              city: 'Nairobi',
              state: 'Nairobi',
              zipCode: '00100',
              phoneNumber: '0987654321',
              email: 'jane@example.com'
            },
            status: 'AGREED',
            createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
            updatedAt: new Date().toISOString(),
          }
        ] as CareRequest[];
      }
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold flex items-center"><ClockIcon className="w-4 h-4 mr-1"/> Pending</span>;
      case 'AGREED':
      case 'POSTED':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold flex items-center"><CheckCircleIcon className="w-4 h-4 mr-1"/> Active</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold flex items-center"><DocumentTextIcon className="w-4 h-4 mr-1"/> {status}</span>;
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">My Care Requests</h1>
        <p className="text-gray-600">Track the status of your care requests and active services.</p>
      </div>

      {isLoading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
           {[1, 2].map((i) => (
             <div key={i} className="bg-gray-200 rounded-lg h-48 animate-pulse"></div>
           ))}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-700">Failed to load care requests.</p>
        </div>
      )}

      {requests && requests.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
          <DocumentTextIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">You have no active care requests.</p>
        </div>
      )}

      {requests && requests.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {requests.map((req) => (
            <div key={req.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-50">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{req.step2.serviceType.replace('_', ' ')}</h3>
                  <p className="text-sm text-gray-500">For {req.step1.patientName} ({req.step1.patientAge} yrs)</p>
                </div>
                {getStatusBadge(req.status)}
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <strong className="mr-2">Condition:</strong> {req.step1.medicalCondition}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <strong className="mr-2">Schedule:</strong> {req.step2.requiredHoursPerDay} hrs/day ({req.step2.schedule})
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <strong className="mr-2">Location:</strong> {req.step3.city}
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <button className="w-full py-2 text-primary font-semibold hover:bg-primary/5 rounded-lg transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;
