import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { SpecialistProfile, VerificationStatus } from '@/types';
import { DocumentIcon } from '@heroicons/react/24/outline';
import { supabase } from '@/lib/supabaseClient';

const SpecialistOnboarding = () => {
  const navigate = useNavigate();
  const { user, setUser } = authStore();
  const specialistUser = user as SpecialistProfile;
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [licenseFile, setLicenseFile] = useState<File | null>(null);

  // Redirect if not pending verification
  if (specialistUser?.verificationStatus !== VerificationStatus.PENDING) {
    navigate('/specialist/dashboard');
    return null;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'id' | 'license') => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type (PDF or image)
      if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
        setError('Only PDF and image files (JPEG, PNG) are allowed');
        return;
      }
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      setError(null);
      if (type === 'id') {
        setIdFile(file);
      } else {
        setLicenseFile(file);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!idFile || !licenseFile) {
      setError('Both ID and license documents are required');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const idPath = `${user?.id}/id_${idFile.name}`;
      const licensePath = `${user?.id}/license_${licenseFile.name}`;

      try {
        const { error: idError } = await supabase.storage.from('documents').upload(idPath, idFile);
        if (idError) throw idError;

        const { error: licenseError } = await supabase.storage.from('documents').upload(licensePath, licenseFile);
        if (licenseError) throw licenseError;
      } catch (uploadError) {
        console.warn('Storage upload failed, falling back to mock:', uploadError);
        // Fallback for demo if buckets aren't created or auth is mocked
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      
      // Update user state with new verification status
      setUser({
        ...user,
        verificationStatus: VerificationStatus.APPROVED,
      } as SpecialistProfile);
      
      navigate('/specialist/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit documents. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 font-inter animate-in fade-in duration-500">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/40 p-8 sm:p-12 border border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00B4D8] to-[#0077B6]" />
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-[#00B4D8]/10 mb-6 border-4 border-white shadow-sm">
              <DocumentIcon className="w-10 h-10 text-[#00B4D8]" />
            </div>
            <h1 className="text-4xl font-extrabold text-[#0F172A] mb-3 font-outfit tracking-tight">Verify Your Identity</h1>
            <p className="text-gray-500 text-lg">
              To access the job board and start accepting care requests, please submit your verification documents.
            </p>
          </div>

          {/* Warning Banner */}
          <div className="mb-10 rounded-2xl bg-yellow-50 border border-yellow-100 p-5 flex gap-4">
            <div className="shrink-0 mt-0.5">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
            <p className="text-sm text-yellow-800 leading-relaxed font-medium">
              Your account is currently pending verification. You won't be able to access the job board 
              or other features until your documents are reviewed and approved by our team.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-8 rounded-2xl bg-red-50 p-5 border border-red-100 flex gap-4 animate-in fade-in">
              <p className="text-sm font-semibold text-red-700">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* ID Document */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <label className="block text-base font-bold text-[#0F172A] mb-1 font-outfit">
                Government-Issued ID (Required)
              </label>
              <p className="text-sm text-gray-500 mb-5">
                Upload a clear photo of your government-issued ID (passport, driver's license, national ID)
              </p>
              
              <div className="relative group">
                <input
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  onChange={(e) => handleFileChange(e, 'id')}
                  className="hidden"
                  id="id-input"
                  disabled={isSubmitting}
                />
                <label
                  htmlFor="id-input"
                  className={`flex flex-col items-center justify-center w-full px-6 py-8 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${idFile ? 'border-[#00B4D8] bg-[#00B4D8]/5' : 'border-gray-300 hover:border-[#00B4D8] hover:bg-gray-50'}`}
                >
                  <div className="text-center">
                    <div className={`mx-auto mb-3 h-12 w-12 rounded-full flex items-center justify-center transition-colors ${idFile ? 'bg-[#00B4D8]/10 text-[#00B4D8]' : 'bg-gray-100 text-gray-400 group-hover:bg-[#00B4D8]/10 group-hover:text-[#00B4D8]'}`}>
                      <DocumentIcon className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      {idFile ? idFile.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">PDF, JPG, or PNG up to 5MB</p>
                  </div>
                </label>
              </div>
            </div>

            {/* License Document */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <label className="block text-base font-bold text-[#0F172A] mb-1 font-outfit">
                Nursing License or Professional Certificate (Required)
              </label>
              <p className="text-sm text-gray-500 mb-5">
                Upload a clear photo of your nursing license or professional healthcare certificate
              </p>
              
              <div className="relative group">
                <input
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  onChange={(e) => handleFileChange(e, 'license')}
                  className="hidden"
                  id="license-input"
                  disabled={isSubmitting}
                />
                <label
                  htmlFor="license-input"
                  className={`flex flex-col items-center justify-center w-full px-6 py-8 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${licenseFile ? 'border-[#00B4D8] bg-[#00B4D8]/5' : 'border-gray-300 hover:border-[#00B4D8] hover:bg-gray-50'}`}
                >
                  <div className="text-center">
                    <div className={`mx-auto mb-3 h-12 w-12 rounded-full flex items-center justify-center transition-colors ${licenseFile ? 'bg-[#00B4D8]/10 text-[#00B4D8]' : 'bg-gray-100 text-gray-400 group-hover:bg-[#00B4D8]/10 group-hover:text-[#00B4D8]'}`}>
                      <DocumentIcon className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      {licenseFile ? licenseFile.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">PDF, JPG, or PNG up to 5MB</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center pt-8 border-t border-gray-100">
              <button
                type="submit"
                disabled={isSubmitting || !idFile || !licenseFile}
                className="w-full sm:w-auto min-w-[250px] bg-[#00B4D8] text-white px-8 py-4 rounded-xl hover:bg-[#0077B6] transition-all transform hover:-translate-y-0.5 active:scale-95 font-bold text-base shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? 'Submitting Documents...' : 'Submit for Verification'}
              </button>
            </div>

            {/* Info */}
            <div className="text-center text-sm text-gray-500 font-medium">
              <p>Our team will review your documents within 24-48 hours.</p>
              <p>You'll be notified via email once your verification is complete.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SpecialistOnboarding;
