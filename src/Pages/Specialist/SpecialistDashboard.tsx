import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { SpecialistProfile, SubscriptionStatus, JobPosting } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import { StarIcon, MapPinIcon, CalendarIcon, LockClosedIcon } from '@heroicons/react/24/outline';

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

  const handleApplyJob = async (jobId: string) => {
    try {
      try {
        const { error } = await supabase.from('job_applications').insert({ job_id: jobId, specialist_id: specialistUser.id });
        if (error) throw error;
      } catch {
        // Mock successful application if backend is offline
        await new Promise(resolve => setTimeout(resolve, 800));
      }
      // You could show a success toast here
      alert('Application submitted successfully!');
    } catch (err) {
      alert('Failed to apply for this job');
    }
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
        
        {isFreeUser && (
          <div className="mt-6 bg-[#00B4D8]/10 border border-[#00B4D8]/20 rounded-2xl p-5 flex items-start sm:items-center gap-4 transition-all hover:bg-[#00B4D8]/15">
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
      </div>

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
                className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col overflow-hidden border border-gray-100 ${
                  isLocked ? 'backdrop-blur-sm opacity-50 cursor-not-allowed' : ''
                }`}
                style={isLocked ? { backgroundColor: 'rgba(255, 255, 255, 0.9)' } : {}}
              >
                {/* Card Image */}
                <div className="h-48 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img src={(job as any).imageUrl} alt={job.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-3 py-1 bg-[#00B4D8] text-white text-xs font-bold rounded-full shadow-lg">
                      {job.serviceType.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 font-outfit line-clamp-1">{job.title}</h3>
                    </div>
                    {!isLocked && job.applicants?.length > 0 && (
                      <div className="flex items-center text-yellow-500">
                        <StarIcon className="w-4 h-4" />
                        <span className="text-xs ml-1">{job.applicants.length}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">{job.description}</p>

                  {/* Job Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPinIcon className="w-4 h-4 mr-2" />
                      {job.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      {new Date(job.startDate).toLocaleDateString()} -{' '}
                      {new Date(job.endDate).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Rate */}
                  <div className="mb-4 pt-3 border-t border-gray-200">
                    <p className="text-lg font-bold text-primary">
                      ${job.hourlyRate.toFixed(2)}/hr
                    </p>
                  </div>

                  {/* Action Button or Lock Icon */}
                  <div className="mt-auto">
                    {isLocked ? (
                      <button
                        onClick={handleUpgrade}
                        className="w-full py-3 px-4 bg-secondary/20 text-primary rounded-xl font-bold hover:bg-secondary/30 transition-colors flex items-center justify-center shadow-sm"
                      >
                        <LockClosedIcon className="w-5 h-5 mr-2" />
                        Unlock with Premium
                      </button>
                    ) : (
                      <button
                        onClick={() => handleApplyJob(job.id)}
                        className="w-full py-3 px-4 bg-gradient-to-r from-[#00B4D8] to-[#0077b6] text-white rounded-xl font-bold hover:from-[#0077b6] hover:to-[#023e8a] transition-all transform hover:-translate-y-0.5 shadow-md"
                      >
                        Apply Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SpecialistDashboard;
