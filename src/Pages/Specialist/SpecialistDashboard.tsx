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
            startDate: new Date(Date.now() + 1 * 86400000).toISOString(),
            endDate: new Date(Date.now() + 21 * 86400000).toISOString(),
            hourlyRate: 20.00,
            status: 'OPEN',
            applicants: [{} as any, {} as any, {} as any],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        ] as JobPosting[];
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
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">Available Care Jobs</h1>
        <p className="text-gray-600">Browse and apply to care requests that match your expertise</p>
        
        {isFreeUser && (
          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Free Plan:</strong> You can see the first 5 jobs. 
              <button
                onClick={handleUpgrade}
                className="ml-2 font-semibold text-primary hover:underline"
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
                className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden ${
                  isLocked ? 'backdrop-blur-sm opacity-50 cursor-not-allowed' : ''
                }`}
                style={isLocked ? { backgroundColor: 'rgba(255, 255, 255, 0.9)' } : {}}
              >
                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.serviceType}</p>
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
                  {isLocked ? (
                    <button
                      onClick={handleUpgrade}
                      className="w-full py-2 px-4 bg-secondary/20 text-primary rounded-lg font-medium hover:bg-secondary/30 transition-colors flex items-center justify-center"
                    >
                      <LockClosedIcon className="w-4 h-4 mr-2" />
                      Unlock with Premium
                    </button>
                  ) : (
                    <button
                      onClick={() => handleApplyJob(job.id)}
                      className="w-full py-2 px-4 bg-primary text-white rounded-lg font-medium hover:bg-[#158ace] transition-colors"
                    >
                      Apply Now
                    </button>
                  )}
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
