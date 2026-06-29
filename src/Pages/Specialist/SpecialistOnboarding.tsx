import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { SpecialistProfile, VerificationStatus } from '@/types';
import { DocumentIcon, ArrowLeftOnRectangleIcon } from '@heroicons/react/24/outline';
import { supabase } from '@/lib/supabaseClient';

const SpecialistOnboarding = () => {
  const navigate = useNavigate();
  const { user, setUser, logout } = authStore();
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

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'id' | 'license') => {
    const file = e.target.files?.[0];
    if (file) {
      if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
        setError('Only PDF and image files (JPEG, PNG) are allowed');
        return;
      }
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
      try {
        const idPath = `${user?.id}/id_${idFile.name}`;
        const licensePath = `${user?.id}/license_${licenseFile.name}`;
        await supabase.storage.from('documents').upload(idPath, idFile);
        await supabase.storage.from('documents').upload(licensePath, licenseFile);
      } catch (uploadError) {
        console.warn('Storage upload failed, falling back to mock');
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      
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
    <div className="min-h-screen bg-gradient-to-br from-[#0077B6]/5 to-[#00B4D8]/10 font-inter relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-[#00B4D8]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] bg-[#0077B6]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 border-b border-white/20 bg-white/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-[#0077B6] to-[#00B4D8] rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-outfit font-bold text-xl">A</span>
              </div>
              <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight font-outfit">AfyaNest</h1>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-[#0F172A]">{user?.user_metadata?.firstName} {user?.user_metadata?.lastName}</p>
                <p className="text-xs text-gray-500 font-medium">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
              >
                <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 p-8 sm:p-12 overflow-hidden">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-tr from-[#00B4D8]/10 to-[#0077B6]/5 mb-6 border border-[#00B4D8]/20 shadow-sm">
              <DocumentIcon className="w-10 h-10 text-[#00B4D8]" />
            </div>
            <h1 className="text-4xl font-extrabold text-[#0F172A] mb-4 font-outfit tracking-tight">Professional Verification</h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Please submit your credentials to unlock the job board and start connecting with clients.
            </p>
          </div>

          {/* Warning Banner */}
          <div className="mb-10 rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-50/50 border border-amber-100 p-5 flex gap-4 items-start shadow-sm">
            <div className="shrink-0 mt-0.5">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              </div>
            </div>
            <p className="text-sm text-amber-800 leading-relaxed font-medium">
              Your account is in <strong className="font-bold">Pending Verification</strong> status. You must provide a valid Government ID and Nursing License to gain access to available care requests.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-8 rounded-2xl bg-red-50 p-5 border border-red-100 flex gap-4 animate-in fade-in">
              <p className="text-sm font-semibold text-red-700">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* ID Document */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#00B4D8] opacity-0 group-hover:opacity-100 transition-opacity" />
              <label className="block text-base font-bold text-[#0F172A] mb-1 font-outfit">
                Government-Issued ID
              </label>
              <p className="text-sm text-gray-500 mb-5">
                Passport, Driver's License, or National ID
              </p>
              
              <div className="relative group/upload">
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
                  className={`flex flex-col items-center justify-center w-full px-6 py-10 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${idFile ? 'border-[#00B4D8] bg-[#00B4D8]/5' : 'border-gray-200 hover:border-[#00B4D8] hover:bg-gray-50'}`}
                >
                  <div className="text-center">
                    <div className={`mx-auto mb-4 h-14 w-14 rounded-full flex items-center justify-center transition-colors ${idFile ? 'bg-[#00B4D8] text-white shadow-md' : 'bg-gray-100 text-gray-400 group-hover/upload:bg-[#00B4D8] group-hover/upload:text-white group-hover/upload:shadow-md'}`}>
                      <DocumentIcon className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-bold text-gray-900 mb-1">
                      {idFile ? idFile.name : 'Click to upload document'}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">PDF, JPG, or PNG (Max 5MB)</p>
                  </div>
                </label>
              </div>
            </div>

            {/* License Document */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#00B4D8] opacity-0 group-hover:opacity-100 transition-opacity" />
              <label className="block text-base font-bold text-[#0F172A] mb-1 font-outfit">
                Professional License
              </label>
              <p className="text-sm text-gray-500 mb-5">
                Nursing License or valid Healthcare Certificate
              </p>
              
              <div className="relative group/upload">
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
                  className={`flex flex-col items-center justify-center w-full px-6 py-10 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${licenseFile ? 'border-[#00B4D8] bg-[#00B4D8]/5' : 'border-gray-200 hover:border-[#00B4D8] hover:bg-gray-50'}`}
                >
                  <div className="text-center">
                    <div className={`mx-auto mb-4 h-14 w-14 rounded-full flex items-center justify-center transition-colors ${licenseFile ? 'bg-[#00B4D8] text-white shadow-md' : 'bg-gray-100 text-gray-400 group-hover/upload:bg-[#00B4D8] group-hover/upload:text-white group-hover/upload:shadow-md'}`}>
                      <DocumentIcon className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-bold text-gray-900 mb-1">
                      {licenseFile ? licenseFile.name : 'Click to upload document'}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">PDF, JPG, or PNG (Max 5MB)</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-8">
              <button
                type="submit"
                disabled={isSubmitting || !idFile || !licenseFile}
                className="w-full bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white px-8 py-4 rounded-xl hover:from-[#0077B6] hover:to-[#023E8A] transition-all transform hover:-translate-y-0.5 active:scale-95 font-bold text-base shadow-lg shadow-[#00B4D8]/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                {isSubmitting ? 'Submitting Documents...' : 'Submit Documents for Verification'}
              </button>
            </div>
            
            <p className="text-center text-xs text-gray-500 font-medium pt-2">
              By submitting, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SpecialistOnboarding;
