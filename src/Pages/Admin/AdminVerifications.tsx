import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';
import { SpecialistProfile, VerificationStatus } from '@/types';
import { DocumentIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const AdminVerifications = () => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [viewingDocument, setViewingDocument] = useState<{ type: 'id' | 'license'; url: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const { data: specialists, isLoading, error, refetch } = useQuery({
    queryKey: ['admin-verifications'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from('specialist_profiles').select('*');
        if (error) throw error;
        return data as SpecialistProfile[];
      } catch (err) {
        return [] as SpecialistProfile[];
      }
    },
  });

  const handleVerification = async (specialistId: string, approved: boolean) => {
    setIsProcessing(true);
    try {
      const status = approved ? VerificationStatus.APPROVED : VerificationStatus.REJECTED;
      const { error } = await supabase.from('specialist_profiles').update({ verificationStatus: status }).eq('id', specialistId);
      if (error) throw error;
      refetch();
      setExpandedRow(null);
    } catch (err) {
      alert('Failed to update verification status');
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case VerificationStatus.PENDING:
        return 'bg-yellow-100 text-yellow-800';
      case VerificationStatus.APPROVED:
        return 'bg-green-100 text-green-800';
      case VerificationStatus.REJECTED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading verifications...</div>;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">Failed to load verifications</p>
      </div>
    );
  }

  const pendingSpecialists = specialists?.filter(s => s.verificationStatus === VerificationStatus.PENDING) || [];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Specialist Verifications</h1>
        <p className="text-gray-600 mt-2">Review and approve specialist KYC submissions</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600">Pending Review</p>
          <p className="text-3xl font-bold text-yellow-600">{pendingSpecialists.length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600">Approved</p>
          <p className="text-3xl font-bold text-green-600">
            {specialists?.filter(s => s.verificationStatus === VerificationStatus.APPROVED).length}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600">Rejected</p>
          <p className="text-3xl font-bold text-red-600">
            {specialists?.filter(s => s.verificationStatus === VerificationStatus.REJECTED).length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {!specialists || specialists.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No specialists to review</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    License Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {specialists.map((specialist) => (
                  <tr key={specialist.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {specialist.firstName} {specialist.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{specialist.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {specialist.licenseNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(specialist.verificationStatus)}`}>
                        {specialist.verificationStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(specialist.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => setExpandedRow(expandedRow === specialist.id ? null : specialist.id)}
                        className="text-primary hover:text-[#158ace] font-medium"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Expanded Row - Document Viewer */}
        {expandedRow && specialists?.find(s => s.id === expandedRow) && (
          <div className="border-t border-gray-200 bg-gray-50 p-6">
            {(() => {
              const specialist = specialists.find(s => s.id === expandedRow);
              return (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Verification Documents - {specialist!.firstName} {specialist!.lastName}
                  </h3>

                  {/* Document Preview Section */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    {/* ID Document */}
                    <div className="border border-gray-300 rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        <DocumentIcon className="w-5 h-5 text-gray-500 mr-2" />
                        <h4 className="font-semibold text-gray-900">Government ID</h4>
                      </div>
                      {specialist!.idDocumentUrl ? (
                        <div className="bg-white rounded border border-gray-200 p-3 min-h-64 flex items-center justify-center">
                          <div className="text-center">
                            <DocumentIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">Document stored in database</p>
                            <button
                              onClick={() => setViewingDocument({ type: 'id', url: specialist!.idDocumentUrl! })}
                              className="mt-3 text-primary hover:underline text-sm font-medium"
                            >
                              View Document
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600 py-8 text-center">No ID document provided</p>
                      )}
                    </div>

                    {/* License Document */}
                    <div className="border border-gray-300 rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        <DocumentIcon className="w-5 h-5 text-gray-500 mr-2" />
                        <h4 className="font-semibold text-gray-900">Nursing License</h4>
                      </div>
                      {specialist!.licenseDocumentUrl ? (
                        <div className="bg-white rounded border border-gray-200 p-3 min-h-64 flex items-center justify-center">
                          <div className="text-center">
                            <DocumentIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">Document stored in database</p>
                            <button
                              onClick={() => setViewingDocument({ type: 'license', url: specialist!.licenseDocumentUrl! })}
                              className="mt-3 text-primary hover:underline text-sm font-medium"
                            >
                              View Document
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600 py-8 text-center">No license document provided</p>
                      )}
                    </div>
                  </div>

                  {/* Approval Actions */}
                  {specialist!.verificationStatus === VerificationStatus.PENDING && (
                    <div className="border-t border-gray-300 pt-6 flex justify-end gap-3">
                      <button
                        onClick={() => handleVerification(specialist!.id, false)}
                        disabled={isProcessing}
                        className="flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium disabled:opacity-50"
                      >
                        <XCircleIcon className="w-5 h-5 mr-2" />
                        Reject
                      </button>
                      <button
                        onClick={() => handleVerification(specialist!.id, true)}
                        disabled={isProcessing}
                        className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors font-medium disabled:opacity-50"
                      >
                        <CheckCircleIcon className="w-5 h-5 mr-2" />
                        Approve
                      </button>
                    </div>
                  )}

                  {specialist!.verificationStatus !== VerificationStatus.PENDING && (
                    <div className={`border-t border-gray-300 pt-6 ${
                      specialist!.verificationStatus === VerificationStatus.APPROVED ? 'text-green-700' : 'text-red-700'
                    }`}>
                      <p className="font-medium">
                        Status: {specialist!.verificationStatus}
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Document Viewer Modal */}
      {viewingDocument && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-semibold">
                {viewingDocument.type === 'id' ? 'Government ID' : 'Nursing License'}
              </h3>
              <button
                onClick={() => setViewingDocument(null)}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
            </div>
            <div className="p-4 text-center">
              <p className="text-gray-600 mb-4">Document stored in PostgreSQL database as binary</p>
              <p className="text-sm text-gray-500">Binary data URL: {viewingDocument.url.substring(0, 50)}...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVerifications;
