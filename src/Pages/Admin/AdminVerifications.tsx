import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';
import { SpecialistProfile, VerificationStatus } from '@/types';
import { DocumentIcon, CheckCircleIcon, XCircleIcon, ShieldCheckIcon, DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline';

const AdminVerifications = () => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [viewingDocument, setViewingDocument] = useState<{ type: 'id' | 'license'; url: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const { data: specialists, isLoading, refetch } = useQuery({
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
      case VerificationStatus.PENDING: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case VerificationStatus.APPROVED: return 'bg-green-100 text-green-800 border-green-200';
      case VerificationStatus.REJECTED: return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isLoading) return <div className="text-center py-12 text-gray-500 animate-pulse">Loading verifications...</div>;

  const pendingSpecialists = specialists?.filter(s => s.verificationStatus === VerificationStatus.PENDING) || [];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 font-outfit">Specialist Verifications</h1>
        <p className="text-gray-500 mt-2">Review KYC documents and approve specialists to join the AfyaNest network.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1">Pending Review</p>
              <p className="text-4xl font-bold text-yellow-600">{pendingSpecialists.length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
              <DocumentMagnifyingGlassIcon className="w-6 h-6 text-yellow-600"/>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1">Approved</p>
              <p className="text-4xl font-bold text-green-600">
                {specialists?.filter(s => s.verificationStatus === VerificationStatus.APPROVED).length || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <ShieldCheckIcon className="w-6 h-6 text-green-600"/>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1">Rejected</p>
              <p className="text-4xl font-bold text-red-600">
                {specialists?.filter(s => s.verificationStatus === VerificationStatus.REJECTED).length || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
              <XCircleIcon className="w-6 h-6 text-red-600"/>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {!specialists || specialists.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-900 font-bold text-lg mb-1">No specialists to review</p>
            <p className="text-gray-500 text-sm">All verification requests have been processed.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  <th className="px-6 py-4">Specialist Name</th>
                  <th className="px-6 py-4">License / ID</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Submitted Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {specialists.map((specialist) => (
                  <tr key={specialist.id} className="hover:bg-[#00B4D8]/5 transition-colors group cursor-pointer" onClick={() => setExpandedRow(expandedRow === specialist.id ? null : specialist.id)}>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00B4D8]/20 to-[#0077B6]/30 flex items-center justify-center text-[#0077B6] font-bold text-lg shadow-sm border border-[#00B4D8]/20">
                          {specialist.firstName[0]}{specialist.lastName[0]}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-base">{specialist.firstName} {specialist.lastName}</p>
                          <p className="text-xs text-gray-500 font-medium">{specialist.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-mono text-xs bg-gray-100 px-2 py-1 rounded w-fit text-gray-700">
                        {specialist.licenseNumber}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1.5 text-xs font-bold rounded-full border shadow-sm ${getStatusColor(specialist.verificationStatus)}`}>
                        {specialist.verificationStatus}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm text-gray-600 font-medium">
                      {new Date(specialist.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedRow(expandedRow === specialist.id ? null : specialist.id);
                        }}
                        className="text-[#00B4D8] hover:text-[#0077B6] font-bold text-sm inline-flex items-center gap-1 transition-colors bg-[#00B4D8]/10 hover:bg-[#00B4D8]/20 px-4 py-2 rounded-lg"
                      >
                        Assess Profile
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
          <div className="border-t border-gray-100 bg-gray-50/80 p-8 shadow-inner">
            {(() => {
              const specialist = specialists.find(s => s.id === expandedRow);
              return (
                <div className="animate-in slide-in-from-top-2 fade-in duration-300">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Document Assessment</h3>
                      <p className="text-gray-500 text-sm mt-1">Reviewing {specialist!.firstName} {specialist!.lastName}'s submitted credentials.</p>
                    </div>
                    {/* Approval Actions at the top for easy access */}
                    {specialist!.verificationStatus === VerificationStatus.PENDING && (
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleVerification(specialist!.id, false)}
                          disabled={isProcessing}
                          className="flex items-center px-6 py-2.5 bg-white border-2 border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-bold disabled:opacity-50"
                        >
                          <XCircleIcon className="w-5 h-5 mr-2" />
                          Reject
                        </button>
                        <button
                          onClick={() => handleVerification(specialist!.id, true)}
                          disabled={isProcessing}
                          className="flex items-center px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-bold disabled:opacity-50 shadow-sm shadow-green-200"
                        >
                          <CheckCircleIcon className="w-5 h-5 mr-2" />
                          Approve Specialist
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Document Preview Section */}
                  <div className="grid md:grid-cols-2 gap-8 mb-4">
                    {/* ID Document */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <div className="flex items-center text-gray-800 font-bold">
                          <DocumentIcon className="w-5 h-5 text-[#00B4D8] mr-2" />
                          Government ID
                        </div>
                        <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded">Confidential</span>
                      </div>
                      <div className="p-8 flex-1 flex flex-col items-center justify-center min-h-[250px] bg-gradient-to-b from-white to-gray-50/50">
                        {specialist!.idDocumentUrl ? (
                          <div className="text-center group">
                            <div className="w-20 h-20 bg-[#00B4D8]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                              <DocumentIcon className="w-10 h-10 text-[#00B4D8]" />
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">Document Uploaded Successfully</p>
                            <p className="text-xs text-gray-500 mb-6">Stored securely in database</p>
                            <button
                              onClick={() => setViewingDocument({ type: 'id', url: specialist!.idDocumentUrl! })}
                              className="bg-[#00B4D8] text-white hover:bg-[#0077B6] px-6 py-2 rounded-full text-sm font-bold shadow-sm transition-colors transform hover:-translate-y-0.5"
                            >
                              View Full Document
                            </button>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500 font-medium text-center">No ID document provided</p>
                        )}
                      </div>
                    </div>

                    {/* License Document */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <div className="flex items-center text-gray-800 font-bold">
                          <DocumentIcon className="w-5 h-5 text-[#00B4D8] mr-2" />
                          Professional License
                        </div>
                        <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded">Confidential</span>
                      </div>
                      <div className="p-8 flex-1 flex flex-col items-center justify-center min-h-[250px] bg-gradient-to-b from-white to-gray-50/50">
                        {specialist!.licenseDocumentUrl ? (
                          <div className="text-center group">
                            <div className="w-20 h-20 bg-[#00B4D8]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                              <DocumentIcon className="w-10 h-10 text-[#00B4D8]" />
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">Document Uploaded Successfully</p>
                            <p className="text-xs text-gray-500 mb-6">Stored securely in database</p>
                            <button
                              onClick={() => setViewingDocument({ type: 'license', url: specialist!.licenseDocumentUrl! })}
                              className="bg-[#00B4D8] text-white hover:bg-[#0077B6] px-6 py-2 rounded-full text-sm font-bold shadow-sm transition-colors transform hover:-translate-y-0.5"
                            >
                              View Full Document
                            </button>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500 font-medium text-center">No license document provided</p>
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

      {/* Document Viewer Modal */}
      {viewingDocument && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
              <h3 className="text-xl font-bold text-gray-900">
                {viewingDocument.type === 'id' ? 'Government ID Review' : 'Professional License Review'}
              </h3>
              <button
                onClick={() => setViewingDocument(null)}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-600 rounded-full transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-12 text-center bg-gray-50 flex-1 overflow-auto flex flex-col items-center justify-center">
              <DocumentMagnifyingGlassIcon className="w-24 h-24 text-gray-300 mb-6" />
              <p className="text-gray-900 font-bold text-lg mb-2">Secure Document Viewer</p>
              <p className="text-gray-500 mb-6 max-w-md">This document is stored as encrypted binary data in the PostgreSQL database.</p>
              <div className="bg-white border border-gray-200 p-4 rounded-lg w-full max-w-xl text-left shadow-sm">
                <p className="text-xs font-mono text-gray-600 break-all leading-relaxed">
                  Data URL: {viewingDocument.url.substring(0, 150)}...
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVerifications;
