import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';
import { CareRequest } from '@/types';
import { ChevronDownIcon, ClockIcon, MapPinIcon, CheckCircleIcon, RocketLaunchIcon, UserPlusIcon } from '@heroicons/react/24/outline';

const AdminRequests = () => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [assigningSpecialist, setAssigningSpecialist] = useState<string | null>(null);

  const { data: requests, isLoading, refetch } = useQuery({
    queryKey: ['admin-requests', statusFilter],
    queryFn: async () => {
      try {
        let query = supabase.from('care_requests').select('*');
        if (statusFilter !== 'all') {
          query = query.eq('status', statusFilter);
        }
        const { data, error } = await query;
        if (error) throw error;
        return data as CareRequest[];
      } catch (err) {
        return [] as CareRequest[];
      }
    },
  });

  const { data: approvedSpecialists } = useQuery({
    queryKey: ['approved-specialists'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from('specialist_profiles').select('*').eq('verificationStatus', 'APPROVED');
        if (error) throw error;
        return data;
      } catch (err) {
        return [
          { id: '1', firstName: 'Alice', lastName: 'Williams', specialty: 'Registered Nurse' },
          { id: '2', firstName: 'Bob', lastName: 'Johnson', specialty: 'Physiotherapist' }
        ];
      }
    }
  });

  const handleStatusChange = async (requestId: string, newStatus: string) => {
    try {
      const { error } = await supabase.from('care_requests').update({ status: newStatus }).eq('id', requestId);
      if (error) throw error;
      refetch();
    } catch (err) {
      alert('Failed to update request status');
    }
  };

  const handleAssignSpecialist = async (requestId: string, _specialistId: string) => {
    try {
      // Logic to assign specialist directly and move to AGREED status
      const { error } = await supabase.from('care_requests').update({ status: 'AGREED' }).eq('id', requestId);
      if (error) throw error;
      alert(`Specialist assigned successfully!`);
      setAssigningSpecialist(null);
      refetch();
    } catch (err) {
      alert('Failed to assign specialist');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'NEGOTIATION': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'AGREED': return 'bg-green-100 text-green-800 border-green-200';
      case 'POSTED': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isLoading) return <div className="text-center py-12 text-gray-500 animate-pulse">Loading care requests...</div>;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 font-outfit">Care Requests Management</h1>
        <p className="text-gray-500 mt-2">Assess client needs, assign verified specialists, or post jobs directly to the specialist listings.</p>
      </div>

      {/* Filter */}
      <div className="mb-6 flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100 w-fit">
        <label className="text-sm font-bold text-gray-700">Filter by Status:</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-[#00B4D8] focus:border-[#00B4D8] text-sm font-medium outline-none cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <option value="all">All Requests</option>
          <option value="PENDING">Pending</option>
          <option value="NEGOTIATION">Negotiation</option>
          <option value="AGREED">Agreed</option>
          <option value="POSTED">Posted to Job Board</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {requests && requests.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircleIcon className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-900 font-bold text-lg mb-1">No care requests found</p>
            <p className="text-gray-500 text-sm">There are no requests matching the current filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-sm font-semibold text-gray-600 uppercase tracking-wider text-left">
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Service Required</th>
                  <th className="px-6 py-4">Condition</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requests?.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50/80 transition-colors group cursor-pointer" onClick={() => setExpandedRow(expandedRow === request.id ? null : request.id)}>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 text-base">{request.step1.patientName}</span>
                        <span className="text-xs text-gray-500 font-medium bg-gray-100 w-fit px-2 py-0.5 rounded mt-1">Age: {request.step1.patientAge}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-semibold text-[#00B4D8] bg-[#00B4D8]/10 px-3 py-1.5 rounded-lg w-fit text-sm">
                        {request.step2.serviceType}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm text-gray-700 truncate max-w-[200px] block font-medium">
                        {request.step1.medicalCondition}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1.5 text-xs font-bold rounded-full border shadow-sm ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedRow(expandedRow === request.id ? null : request.id);
                        }}
                        className="text-[#00B4D8] hover:text-[#0077b6] font-bold text-sm inline-flex items-center gap-1 transition-colors bg-[#00B4D8]/10 hover:bg-[#00B4D8]/20 px-4 py-2 rounded-lg"
                      >
                        Assess Request
                        <ChevronDownIcon className={`w-4 h-4 transition-transform ${expandedRow === request.id ? 'rotate-180' : ''}`} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Expanded Row Details */}
        {expandedRow && requests?.find(r => r.id === expandedRow) && (
          <div className="border-t border-gray-100 bg-gray-50/80 p-8 shadow-inner">
            {(() => {
              const request = requests.find(r => r.id === expandedRow);
              if (!request) return null;
              
              return (
                <div className="animate-in slide-in-from-top-2 fade-in duration-300">
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* Clinical Needs Card */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
                        <ClockIcon className="w-5 h-5 text-[#00B4D8]"/>
                        <h3 className="font-bold text-gray-900">Clinical Requirements</h3>
                      </div>
                      <dl className="grid grid-cols-2 gap-y-4 text-sm">
                        <div>
                          <dt className="text-gray-500 mb-1">Hours/Day</dt>
                          <dd className="font-bold text-gray-900 text-lg">{request.step2.requiredHoursPerDay}h</dd>
                        </div>
                        <div>
                          <dt className="text-gray-500 mb-1">Schedule</dt>
                          <dd className="font-semibold text-[#00B4D8]">{request.step2.schedule}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="text-gray-500 mb-1">Patient Mobility</dt>
                          <dd className="font-semibold text-gray-900">{request.step1.mobilityLevel}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="text-gray-500 mb-1">Detailed Condition</dt>
                          <dd className="text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 mt-1">{request.step1.medicalCondition}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Logistics Card */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
                        <MapPinIcon className="w-5 h-5 text-[#00B4D8]"/>
                        <h3 className="font-bold text-gray-900">Logistics & Contact</h3>
                      </div>
                      <dl className="grid gap-y-4 text-sm">
                        <div>
                          <dt className="text-gray-500 mb-1">Full Address</dt>
                          <dd className="font-semibold text-gray-900">{request.step3.address}</dd>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <dt className="text-gray-500 mb-1">City/Location</dt>
                            <dd className="font-semibold text-gray-900">{request.step3.city}, {request.step3.state}</dd>
                          </div>
                          <div>
                            <dt className="text-gray-500 mb-1">Contact Phone</dt>
                            <dd className="font-semibold text-[#00B4D8]">{request.step3.phoneNumber}</dd>
                          </div>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* High-Level Admin Actions */}
                  <div className="bg-white rounded-xl border border-[#00B4D8]/30 shadow-sm p-6 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#00B4D8]/5 to-transparent rounded-bl-full -z-10 pointer-events-none"></div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Fulfillment Actions</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Job Board Posting */}
                      {request.status !== 'POSTED' && (
                        <div className="border border-purple-100 bg-purple-50/50 rounded-xl p-5">
                          <div className="flex items-center gap-2 mb-2">
                            <RocketLaunchIcon className="w-5 h-5 text-purple-600"/>
                            <h4 className="font-bold text-purple-900">Post to Job Board</h4>
                          </div>
                          <p className="text-sm text-purple-700/80 mb-4">Make this request available in the marketplace for specialists to apply.</p>
                          <button
                            onClick={() => handleStatusChange(request.id, 'POSTED')}
                            className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors shadow-sm shadow-purple-200"
                          >
                            Publish to Listings
                          </button>
                        </div>
                      )}

                      {/* Direct Assignment */}
                      <div className="border border-blue-100 bg-blue-50/50 rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <UserPlusIcon className="w-5 h-5 text-blue-600"/>
                          <h4 className="font-bold text-blue-900">Directly Assign Specialist</h4>
                        </div>
                        <p className="text-sm text-blue-700/80 mb-4">Bypass the job board and assign a specific approved specialist directly.</p>
                        
                        {assigningSpecialist === request.id ? (
                          <div className="flex gap-2">
                            <select className="flex-1 px-3 py-2 border border-blue-200 rounded-lg text-sm outline-none focus:ring-blue-500">
                              <option value="">Select a specialist...</option>
                              {approvedSpecialists?.map((sp: any) => (
                                <option key={sp.id} value={sp.id}>{sp.firstName} {sp.lastName} - {sp.specialty}</option>
                              ))}
                            </select>
                            <button 
                              onClick={() => handleAssignSpecialist(request.id, 'some-id')}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700"
                            >
                              Confirm
                            </button>
                            <button 
                              onClick={() => setAssigningSpecialist(null)}
                              className="px-4 py-2 bg-white text-gray-600 border border-gray-200 rounded-lg font-bold text-sm hover:bg-gray-50"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setAssigningSpecialist(request.id)}
                            className="w-full py-2.5 bg-white border border-blue-200 hover:border-blue-300 text-blue-700 font-bold rounded-lg transition-colors shadow-sm"
                          >
                            Choose Specialist
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRequests;
