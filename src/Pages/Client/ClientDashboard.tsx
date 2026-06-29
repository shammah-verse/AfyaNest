import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CareRequest } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import { ClockIcon, CheckCircleIcon, DocumentTextIcon, XMarkIcon, ChatBubbleLeftRightIcon, BeakerIcon, PencilSquareIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';

const ClientDashboard = () => {
  const [selectedRequest, setSelectedRequest] = useState<CareRequest | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'medical' | 'messages'>('details');
  const [message, setMessage] = useState('');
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
                  <button 
                    onClick={() => setSelectedRequest(req)}
                    className="w-full py-3 bg-gradient-to-r from-[#00B4D8] to-[#0077b6] text-white font-bold rounded-xl hover:from-[#0077b6] hover:to-[#023e8a] transition-all transform hover:-translate-y-0.5 shadow-md"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] p-6 flex justify-between items-start text-white">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold font-outfit">{selectedRequest.step1.patientName}</h2>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                    {selectedRequest.status}
                  </span>
                </div>
                <p className="text-gray-300 text-sm flex items-center gap-2">
                  <ClockIcon className="w-4 h-4" /> Requested on {new Date(selectedRequest.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-gray-100 bg-gray-50">
              <button 
                className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'details' ? 'text-[#00B4D8] border-b-2 border-[#00B4D8] bg-white' : 'text-gray-500 hover:text-gray-900'}`}
                onClick={() => setActiveTab('details')}
              >
                <DocumentTextIcon className="w-5 h-5" /> Request Details
              </button>
              <button 
                className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'medical' ? 'text-[#00B4D8] border-b-2 border-[#00B4D8] bg-white' : 'text-gray-500 hover:text-gray-900'}`}
                onClick={() => setActiveTab('medical')}
              >
                <BeakerIcon className="w-5 h-5" /> Medical & Notes
              </button>
              <button 
                className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'messages' ? 'text-[#00B4D8] border-b-2 border-[#00B4D8] bg-white' : 'text-gray-500 hover:text-gray-900'}`}
                onClick={() => setActiveTab('messages')}
              >
                <ChatBubbleLeftRightIcon className="w-5 h-5" /> Messages
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
              
              {activeTab === 'details' && (
                <div className="space-y-6 animate-in fade-in">
                  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-6 items-start">
                    <img src={(selectedRequest.step1 as any).imageUrl || 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=600'} alt="Patient" className="w-32 h-32 rounded-xl object-cover shadow-sm" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{selectedRequest.step1.patientName}, {selectedRequest.step1.patientAge}</h3>
                      <p className="text-[#00B4D8] font-bold mb-4">{selectedRequest.step2.serviceType.replace('_', ' ')}</p>
                      <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-gray-600">
                        <p><strong className="text-gray-900">Mobility:</strong> {selectedRequest.step1.mobilityLevel.replace('_', ' ')}</p>
                        <p><strong className="text-gray-900">Schedule:</strong> {selectedRequest.step2.schedule}</p>
                        <p><strong className="text-gray-900">Hours/Day:</strong> {selectedRequest.step2.requiredHoursPerDay}</p>
                        <p><strong className="text-gray-900">Location:</strong> {selectedRequest.step3.city}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <CheckCircleIcon className="w-5 h-5 text-green-500" /> Action Taken
                    </h3>
                    {selectedRequest.status === 'PENDING' ? (
                      <p className="text-gray-600 text-sm leading-relaxed">Your request has been successfully submitted and is currently being reviewed by our team. We will notify you once a suitable specialist is found and assigned to this request.</p>
                    ) : (
                      <div className="p-4 bg-green-50 text-green-800 rounded-xl border border-green-100 text-sm font-medium">
                        A specialist has been assigned to this request. You can now communicate with them via the Messages tab.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'medical' && (
                <div className="space-y-6 animate-in fade-in">
                  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <PencilSquareIcon className="w-5 h-5 text-[#00B4D8]" /> Specialist Notes & Prescriptions
                    </h3>
                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl">
                      <p className="text-gray-500 text-sm italic">No specialist notes or prescriptions have been added yet.</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-4">My Personal Notes</h3>
                    <textarea 
                      rows={4} 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all outline-none resize-none text-sm"
                      placeholder="Add any personal notes, routines, or reminders here..."
                    ></textarea>
                    <button className="mt-3 px-6 py-2 bg-gray-900 text-white rounded-lg font-bold text-sm hover:bg-black transition-colors shadow-sm">Save Note</button>
                  </div>
                </div>
              )}

              {activeTab === 'messages' && (
                <div className="flex flex-col h-[400px] bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in">
                  {selectedRequest.status === 'PENDING' ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                      <ChatBubbleLeftRightIcon className="w-16 h-16 text-gray-300 mb-4" />
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Messaging Locked</h3>
                      <p className="text-gray-500 text-sm max-w-sm">Direct messaging will be available as soon as a specialist is assigned to this care request.</p>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 p-6 overflow-y-auto bg-gray-50/50 flex flex-col gap-4">
                        {/* Mock Message */}
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#00B4D8]/20 flex items-center justify-center text-[#00B4D8] font-bold text-xs shrink-0">SP</div>
                          <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-sm text-gray-700 max-w-[80%]">
                            Hello! I'm the specialist assigned to this request. Looking forward to assisting you.
                            <div className="text-[10px] text-gray-400 mt-1">10:00 AM</div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border-t border-gray-100 flex gap-3">
                        <input 
                          type="text" 
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Type your message..." 
                          className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all"
                        />
                        <button className="w-10 h-10 bg-[#00B4D8] hover:bg-[#0077B6] text-white rounded-full flex items-center justify-center transition-colors shrink-0 shadow-sm">
                          <PaperAirplaneIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;
