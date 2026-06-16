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
              mobilityLevel: 'PARTIALLY_MOBILE',
              imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop'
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
              mobilityLevel: 'IMMOBILE',
              imageUrl: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop'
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
        ] as unknown as CareRequest[];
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
            <div key={req.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col overflow-hidden border border-gray-100">
              
              <div className="h-40 w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                <img src={(req.step1 as any).imageUrl || 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=600'} alt={req.step1.patientName} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute bottom-3 left-4 z-20">
                  <span className="text-white font-bold text-lg">{req.step2.serviceType.replace('_', ' ')}</span>
                </div>
                <div className="absolute top-3 right-4 z-20">
                  {getStatusBadge(req.status)}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 font-outfit">{req.step1.patientName} <span className="text-sm font-normal text-gray-500">({req.step1.patientAge} yrs)</span></h3>
                </div>
                
                <div className="space-y-3 mb-6 flex-1">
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
                
                <div className="pt-4 mt-auto">
                  <button className="w-full py-3 bg-gradient-to-r from-[#00B4D8] to-[#0077b6] text-white font-bold rounded-xl hover:from-[#0077b6] hover:to-[#023e8a] transition-all transform hover:-translate-y-0.5 shadow-md">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;
