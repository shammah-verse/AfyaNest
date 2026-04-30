import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { SpecialistProfile, SubscriptionStatus, JobPosting } from '@/types';
import apiClient from '@/services/api';
import { StarIcon, MapPinIcon, CalendarIcon, LockClosedIcon } from '@heroicons/react/24/outline';

const SpecialistDashboard = () => {
  const navigate = useNavigate();
  const { user } = authStore();
  const specialistUser = user as SpecialistProfile;

  const { data: jobs, isLoading, error } = useQuery({
    queryKey: ['specialist-jobs'],
    queryFn: async () => {
      const response = await apiClient.get('/jobs');
      return response.data as JobPosting[];
    },
  });

  const isFreeUser = specialistUser?.subscriptionStatus === SubscriptionStatus.FREE;

  const handleApplyJob = async (jobId: string) => {
    try {
      await apiClient.post(`/jobs/${jobId}/apply`);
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
