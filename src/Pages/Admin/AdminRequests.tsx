import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';
import { CareRequest } from '@/types';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const AdminRequests = () => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const { data: requests, isLoading, error, refetch } = useQuery({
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

  const handleStatusChange = async (requestId: string, newStatus: string) => {
    try {
      const { error } = await supabase.from('care_requests').update({ status: newStatus }).eq('id', requestId);
      if (error) throw error;
      refetch();
    } catch (err) {
      alert('Failed to update request status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'NEGOTIATION':
        return 'bg-blue-100 text-blue-800';
      case 'AGREED':
        return 'bg-green-100 text-green-800';
      case 'POSTED':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getNextStatuses = (currentStatus: string): string[] => {
    switch (currentStatus) {
      case 'PENDING':
        return ['NEGOTIATION'];
      case 'NEGOTIATION':
        return ['AGREED', 'PENDING'];
      case 'AGREED':
        return ['POSTED'];
      case 'POSTED':
        return [];
      default:
        return [];
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading care requests...</div>;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">Failed to load care requests</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Care Requests</h1>
        <p className="text-gray-600 mt-2">Manage incoming care requests and track their status</p>
      </div>

      {/* Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
        >
          <option value="all">All Requests</option>
          <option value="PENDING">Pending</option>
          <option value="NEGOTIATION">Negotiation</option>
          <option value="AGREED">Agreed</option>
          <option value="POSTED">Posted</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {requests && requests.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No care requests found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Service Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Condition
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Date Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {requests?.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{request.step1.patientName}</p>
                        <p className="text-xs text-gray-500">Age: {request.step1.patientAge}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-700">{request.step2.serviceType}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-700 truncate max-w-xs block">
                        {request.step1.medicalCondition}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => setExpandedRow(expandedRow === request.id ? null : request.id)}
                        className="text-primary hover:text-[#158ace] font-medium flex items-center"
                      >
                        <span>Manage</span>
                        <ChevronDownIcon className={`w-4 h-4 ml-1 transition-transform ${expandedRow === request.id ? 'rotate-180' : ''}`} />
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
          <div className="border-t border-gray-200 bg-gray-50 p-6">
            {(() => {
              const request = requests.find(r => r.id === expandedRow);
              const nextStatuses = getNextStatuses(request!.status);
              return (
                <div>
                  {/* Details */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Care Details</h3>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Hours per day:</dt>
                          <dd className="font-medium">{request!.step2.requiredHoursPerDay}h</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Schedule:</dt>
                          <dd className="font-medium">{request!.step2.schedule}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Mobility:</dt>
                          <dd className="font-medium">{request!.step1.mobilityLevel}</dd>
                        </div>
                      </dl>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Location & Contact</h3>
                      <dl className="space-y-2 text-sm">
                        <div>
                          <dt className="text-gray-600">Address:</dt>
                          <dd className="font-medium">{request!.step3.address}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-600">City:</dt>
                          <dd className="font-medium">{request!.step3.city}, {request!.step3.state}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Phone:</dt>
                          <dd className="font-medium">{request!.step3.phoneNumber}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Status Transition */}
                  {nextStatuses.length > 0 && (
                    <div className="border-t border-gray-300 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Update Status</h3>
                      <div className="flex flex-wrap gap-2">
                        {nextStatuses.map((status) => (
                          <button
                            key={status}
                            onClick={() => handleStatusChange(request!.id, status)}
                            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-[#158ace] transition-colors text-sm font-medium"
                          >
                            Move to {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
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
