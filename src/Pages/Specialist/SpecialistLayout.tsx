import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { SpecialistProfile, VerificationStatus } from '@/types';
import { ArrowLeftOnRectangleIcon } from '@heroicons/react/24/outline';

const SpecialistLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = authStore();
  const specialistUser = user as SpecialistProfile;

  const isOnboarding = specialistUser?.verificationStatus === VerificationStatus.PENDING;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/specialist/dashboard', label: 'Dashboard', disabled: isOnboarding },
    { path: '/specialist/billing', label: 'Billing', disabled: isOnboarding },
  ];

  if (isOnboarding) {
    // Skip navigation for onboarding
    return (
      <div className="min-h-screen bg-background">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-primary">AfyaNest Specialist</h1>
            </div>

            <div className="flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => !item.disabled && navigate(item.path)}
                  disabled={item.disabled}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    location.pathname === item.path
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  } ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right text-sm">
                <p className="font-semibold text-gray-900">{user?.firstName} {user?.lastName}</p>
                <p className="text-gray-500">Specialist</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <ArrowLeftOnRectangleIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <Outlet />
      </div>
    </div>
  );
};

export default SpecialistLayout;
