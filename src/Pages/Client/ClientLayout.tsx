import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { ArrowLeftOnRectangleIcon } from '@heroicons/react/24/outline';
import ChatbotButton from '@/Components/Socials/ChatbotButton';

const ClientLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = authStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/client/dashboard', label: 'My Requests' },
    { path: '/client/profile', label: 'Profile Settings' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-transparent bg-gradient-to-r from-primary to-primaryDark bg-clip-text">AfyaNest Client</h1>
            </div>

            <div className="flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right text-sm hidden sm:block">
                <p className="font-semibold text-gray-900">{user?.firstName} {user?.lastName}</p>
                <p className="text-gray-500">Client</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-red-500 transition-colors"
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

      <ChatbotButton />
    </div>
  );
};

export default ClientLayout;
