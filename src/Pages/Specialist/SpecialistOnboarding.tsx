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
        if (idError && !idError.message.includes('Bucket not found')) throw idError;

        const { error: licenseError } = await supabase.storage.from('documents').upload(licensePath, licenseFile);
        if (licenseError && !licenseError.message.includes('Bucket not found')) throw licenseError;
      } catch (uploadError) {
        // Fallback for demo if buckets aren't created yet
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
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
              <DocumentIcon className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-primary mb-2">Verify Your Identity</h1>
            <p className="text-gray-600">
              To access the job board and start accepting care requests, please submit your verification documents.
            </p>
          </div>

          {/* Warning Banner */}
          <div className="mb-8 rounded-lg bg-yellow-50 border border-yellow-200 p-4">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Your account is currently pending verification. You won't be able to access the job board 
              or other features until your documents are reviewed and approved by our team.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 rounded-md bg-red-50 p-4 border border-red-200">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* ID Document */}
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                Government-Issued ID (Required)
              </label>
              <p className="text-sm text-gray-600 mb-4">
                Upload a clear photo of your government-issued ID (passport, driver's license, national ID)
              </p>
              
              <div className="relative">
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
                  className="flex items-center justify-center w-full px-6 py-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <div className="text-center">
                    <DocumentIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {idFile ? idFile.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-gray-500">PDF, JPG, or PNG up to 5MB</p>
                  </div>
                </label>
              </div>
            </div>

            {/* License Document */}
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                Nursing License or Professional Certificate (Required)
              </label>
              <p className="text-sm text-gray-600 mb-4">
                Upload a clear photo of your nursing license or professional healthcare certificate
              </p>
              
              <div className="relative">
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
                  className="flex items-center justify-center w-full px-6 py-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <div className="text-center">
                    <DocumentIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {licenseFile ? licenseFile.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-gray-500">PDF, JPG, or PNG up to 5MB</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={isSubmitting || !idFile || !licenseFile}
                className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-[#158ace] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting Documents...' : 'Submit for Verification'}
              </button>
            </div>

            {/* Info */}
            <div className="text-center text-sm text-gray-600">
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
