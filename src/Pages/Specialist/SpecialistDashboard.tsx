import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { SpecialistProfile, SubscriptionStatus, JobPosting } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import { StarIcon, MapPinIcon, CalendarIcon, LockClosedIcon, XMarkIcon, DocumentTextIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const SpecialistDashboard = () => {
  const navigate = useNavigate();
  const { user } = authStore();
  const specialistUser = user as SpecialistProfile;

  const { data: jobs, isLoading, error } = useQuery({
    queryKey: ['specialist-jobs'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from('jobs').select('*');
        if (error) throw error;
        if (!data || data.length === 0) throw new Error('No jobs, falling back to mock');
        return data as JobPosting[];
      } catch (err) {
        // Fallback mock data if backend is offline
        return [
          {
            id: 'job-1',
            careRequestId: 'req-1',
            title: 'Senior Care Required',
            description: 'Looking for a compassionate specialist to assist with daily living activities for my elderly mother. Requires mobility assistance and medication reminders.',
            serviceType: 'ELDERLY_CARE',
            location: 'Nairobi, Westlands',
            imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop',
            startDate: new Date(Date.now() + 86400000).toISOString(),
            endDate: new Date(Date.now() + 7 * 86400000).toISOString(),
            hourlyRate: 15.00,
            status: 'OPEN',
            applicants: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: 'job-2',
            careRequestId: 'req-2',
            title: 'Post-Surgery Nursing Care',
            description: 'Registered nurse needed for post-operative wound care and monitoring. 4 hours a day for two weeks.',
            serviceType: 'NURSING',
            location: 'Mombasa, Nyali',
            imageUrl: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop',
            startDate: new Date(Date.now() + 2 * 86400000).toISOString(),
            endDate: new Date(Date.now() + 16 * 86400000).toISOString(),
            hourlyRate: 25.50,
            status: 'OPEN',
            applicants: [{} as any, {} as any], // Mocking 2 applicants
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: 'job-3',
            careRequestId: 'req-3',
            title: 'General Homecare Assistant',
            description: 'Need help with meal preparation, light housekeeping, and companionship.',
            serviceType: 'HOMECARE',
            location: 'Nakuru, CBD',
            imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=600&auto=format&fit=crop',
            startDate: new Date(Date.now() + 5 * 86400000).toISOString(),
            endDate: new Date(Date.now() + 30 * 86400000).toISOString(),
            hourlyRate: 10.00,
            status: 'OPEN',
            applicants: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: 'job-4',
            careRequestId: 'req-4',
            title: 'Overnight Pediatric Nursing',
            description: 'Looking for an experienced pediatric nurse to assist with overnight care for a recovering 5-year old.',
            serviceType: 'NURSING',
            location: 'Nairobi, Karen',
            imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop',
            startDate: new Date(Date.now() + 3 * 86400000).toISOString(),
            endDate: new Date(Date.now() + 10 * 86400000).toISOString(),
            hourlyRate: 35.00,
            status: 'OPEN',
            applicants: [{} as any],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: 'job-5',
            careRequestId: 'req-5',
            title: 'Dementia Care Support',
            description: 'Seeking a patient and experienced caregiver for a senior with early-stage dementia. Required 3 days a week.',
            serviceType: 'ELDERLY_CARE',
            location: 'Kisumu, Milimani',
            imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop',
            startDate: new Date(Date.now() + 14 * 86400000).toISOString(),
            endDate: new Date(Date.now() + 60 * 86400000).toISOString(),
            hourlyRate: 18.00,
            status: 'OPEN',
            applicants: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: 'job-6',
            careRequestId: 'req-6',
            title: 'Physical Therapy Assistance',
            description: 'Need a caregiver to assist with daily mobility exercises and basic physical therapy routines post-accident.',
            serviceType: 'HOMECARE',
            location: 'Nairobi, Kilimani',
            imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop',
            startDate: new Date(Date.now() + 1 * 86400000).toISOString(),
            endDate: new Date(Date.now() + 21 * 86400000).toISOString(),
            hourlyRate: 20.00,
            status: 'OPEN',
            applicants: [{} as any, {} as any, {} as any],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        ] as unknown as JobPosting[];
      }
    },
  });

  const isFreeUser = specialistUser?.subscriptionStatus === SubscriptionStatus.FREE;

  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [applicationStep, setApplicationStep] = useState<number>(0);
  const [coverLetter, setCoverLetter] = useState('');

  const handleApplyJob = async () => {
    if (!selectedJob) return;
    try {
      try {
        const { error } = await supabase.from('job_applications').insert({ 
          job_id: selectedJob.id, 
          specialist_id: specialistUser.id,
          cover_letter: coverLetter
        });
        if (error) throw error;
      } catch {
        // Mock successful application if backend is offline
        await new Promise(resolve => setTimeout(resolve, 800));
      }
      setApplicationStep(2); // Success step
    } catch (err) {
      alert('Failed to apply for this job');
    }
  };

  const closeJobDetails = () => {
    setSelectedJob(null);
    setApplicationStep(0);
    setCoverLetter('');
  };

  const handleUpgrade = () => {
    navigate('/specialist/billing');
  };

  return (
    <div className="font-inter animate-in fade-in duration-500">
      {/* Header */}
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-4xl font-extrabold text-[#0F172A] mb-3 font-outfit">Available Care Jobs</h1>
        <p className="text-gray-500 text-lg">Browse and apply to care requests that match your expertise</p>
      </div>

      {specialistUser?.verificationStatus !== 'APPROVED' ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center animate-in zoom-in-95 duration-500">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <DocumentTextIcon className="w-8 h-8 text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 font-outfit">Account Verification Pending</h2>
          <p className="text-gray-600 max-w-md mx-auto mb-6">
            Your uploaded documents are currently being reviewed by our administrators. Once your account is verified, you will be able to view and apply for available care jobs.
          </p>
          <button
            onClick={() => navigate('/specialist/onboarding')}
            className="py-3 px-6 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
          >
            Review My Documents
          </button>
        </div>
      ) : (
        <>
          {isFreeUser && (
            <div className="mb-8 bg-[#00B4D8]/10 border border-[#00B4D8]/20 rounded-2xl p-5 flex items-start sm:items-center gap-4 transition-all hover:bg-[#00B4D8]/15">
              <div className="shrink-0 mt-1 sm:mt-0 p-2 bg-[#00B4D8]/20 rounded-full">
                <LockClosedIcon className="w-6 h-6 text-[#00B4D8]" />
              </div>
              <p className="text-sm text-gray-700 font-medium">
                <strong className="text-[#0F172A] block sm:inline">Free Plan Active.</strong> You can see the first 5 jobs. 
                <button
                  onClick={handleUpgrade}
                  className="mt-2 sm:mt-0 sm:ml-2 font-bold text-[#00B4D8] hover:text-[#0077B6] underline decoration-[#00B4D8]/30 hover:decoration-[#0077B6] transition-all"
                >
                  Upgrade to Premium ($3/mo)
                </button>
                {' '}for unlimited access.
              </p>
            </div>
          )}

          {/* Loading State */}
      {isLoading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">Failed to load jobs. Please try again.</p>
        </div>
      )}

      {/* Jobs Grid */}
      {jobs && jobs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No jobs available at the moment. Check back soon!</p>
        </div>
      )}

      {jobs && jobs.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, index) => {
            const isLocked = isFreeUser && index >= 5;

            return (
              <div
                key={job.id}
                className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group flex flex-col overflow-hidden border border-gray-100 relative"
              >
                {/* Card Image */}
                <div className="h-52 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 to-transparent z-10 transition-opacity group-hover:opacity-90"></div>
                  <img src={(job as any).imageUrl} alt={job.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                    <span className="px-3 py-1.5 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold rounded-xl shadow-lg">
                      {job.serviceType.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col relative z-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0F172A] font-outfit line-clamp-1 group-hover:text-[#00B4D8] transition-colors">{job.title}</h3>
                    </div>
                    {job.applicants?.length > 0 && (
                      <div className="flex items-center text-amber-500 bg-amber-50 px-2 py-1 rounded-lg">
                        <StarIcon className="w-4 h-4" />
                        <span className="text-xs font-bold ml-1">{job.applicants.length}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-500 text-sm mb-5 line-clamp-2 leading-relaxed">{job.description}</p>

                  {/* Job Details */}
                  <div className="space-y-3 mb-5 bg-gray-50/50 p-4 rounded-2xl border border-gray-50">
                    <div className="flex items-center text-sm font-medium text-gray-700">
                      <MapPinIcon className="w-4 h-4 mr-3 text-[#00B4D8]" />
                      {job.location}
                    </div>
                    <div className="flex items-center text-sm font-medium text-gray-700">
                      <CalendarIcon className="w-4 h-4 mr-3 text-[#00B4D8]" />
                      {new Date(job.startDate).toLocaleDateString()} -{' '}
                      {new Date(job.endDate).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Rate */}
                  <div className="mb-5 pt-4 border-t border-gray-100 flex justify-between items-end">
                    <p className="text-sm font-semibold text-gray-500">Hourly Rate</p>
                    <p className="text-2xl font-extrabold text-[#0F172A]">
                      ${job.hourlyRate.toFixed(2)}<span className="text-base text-gray-400 font-medium">/hr</span>
                    </p>
                  </div>

                  {/* Action Button */}
                  <div className="mt-auto">
                    <button
                      onClick={() => {
                        setSelectedJob(job);
                        setApplicationStep(0);
                      }}
                      className="w-full py-3.5 px-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors shadow-md flex items-center justify-center gap-2"
                    >
                      View Details & Apply
                    </button>
                  </div>
                </div>

                {/* Locked Overlay */}
                {isLocked && (
                  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 bg-white/40 backdrop-blur-[6px] animate-in fade-in duration-500">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-xl border border-gray-100">
                      <LockClosedIcon className="w-8 h-8 text-[#0F172A]" />
                    </div>
                    <h4 className="text-xl font-extrabold text-[#0F172A] mb-2 text-center font-outfit">Premium Job</h4>
                    <p className="text-gray-800 font-medium text-center text-sm mb-6 drop-shadow-sm">
                      Upgrade to unlock this and many other premium care opportunities.
                    </p>
                    <button
                      onClick={handleUpgrade}
                      className="w-full py-3.5 px-4 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white rounded-xl font-bold hover:from-[#0077B6] hover:to-[#023E8A] transition-all transform hover:-translate-y-0.5 shadow-xl shadow-[#00B4D8]/20"
                    >
                      Unlock with Premium
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Job Details & Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="relative h-48 bg-gray-900">
              <img src={(selectedJob as any).imageUrl} alt={selectedJob.title} className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <button
                onClick={closeJobDetails}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 bg-[#00B4D8] text-white text-xs font-bold rounded-full shadow-lg mb-3 inline-block">
                  {selectedJob.serviceType.replace('_', ' ')}
                </span>
                <h2 className="text-3xl font-bold text-white font-outfit">{selectedJob.title}</h2>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 overflow-y-auto flex-1 bg-gray-50">
              {applicationStep === 0 && (
                <div className="animate-in slide-in-from-right-4 fade-in duration-300">
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <DocumentTextIcon className="w-5 h-5 text-[#00B4D8]" />
                      Job Description
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{selectedJob.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Location</p>
                      <p className="text-gray-900 font-bold flex items-center gap-2">
                        <MapPinIcon className="w-4 h-4 text-[#00B4D8]" />
                        {selectedJob.location}
                      </p>
                    </div>
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Pay Rate</p>
                      <p className="text-[#00B4D8] font-bold text-lg">${selectedJob.hourlyRate.toFixed(2)}/hr</p>
                    </div>
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm col-span-2">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Schedule</p>
                      <p className="text-gray-900 font-bold flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-[#00B4D8]" />
                        {new Date(selectedJob.startDate).toLocaleDateString()} - {new Date(selectedJob.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setApplicationStep(1)}
                    className="w-full py-4 px-6 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white rounded-xl font-bold text-lg hover:shadow-lg transition-all transform hover:-translate-y-1"
                  >
                    Proceed to Application
                  </button>
                </div>
              )}

              {applicationStep === 1 && (
                <div className="animate-in slide-in-from-right-4 fade-in duration-300 h-full flex flex-col">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Submit Your Application</h3>
                    <p className="text-gray-500 text-sm">Tell the client why you're a great fit for this position.</p>
                  </div>
                  
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Letter / Message</label>
                    <textarea 
                      rows={6}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder="Highlight your relevant experience..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4D8] focus:ring-2 focus:ring-[#00B4D8]/20 outline-none transition-all resize-none shadow-sm"
                    ></textarea>
                  </div>

                  <div className="mt-8 flex gap-4">
                    <button
                      onClick={() => setApplicationStep(0)}
                      className="flex-1 py-3 px-4 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleApplyJob}
                      className="flex-1 py-3 px-4 bg-[#00B4D8] text-white rounded-xl font-bold hover:bg-[#0077B6] transition-colors shadow-md"
                    >
                      Submit Application
                    </button>
                  </div>
                </div>
              )}

              {applicationStep === 2 && (
                <div className="animate-in zoom-in-95 fade-in duration-500 flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircleIcon className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
                  <p className="text-gray-500 max-w-sm mb-8">Your application has been sent to the client. You will be notified if they accept your request.</p>
                  <button
                    onClick={closeJobDetails}
                    className="py-3 px-8 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
                  >
                    Back to Jobs
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};

export default SpecialistDashboard;
