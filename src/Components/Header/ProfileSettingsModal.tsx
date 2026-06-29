import { useState } from 'react';
import { XMarkIcon, UserCircleIcon, Cog6ToothIcon, BellIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { authStore } from '@/stores/authStore';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const ProfileSettingsModal = ({ isOpen, onClose }: Props) => {
  const { user } = authStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'security'>('profile');

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Slide-over panel */}
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl z-[101] flex flex-col animate-in slide-in-from-right duration-300 font-inter">
        <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-2xl font-bold text-[#0F172A] font-outfit">Settings</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Header Info */}
          <div className="p-6 flex flex-col items-center border-b border-gray-100 bg-gray-50/50">
            <div className="w-24 h-24 bg-[#00B4D8]/10 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-sm">
              <UserCircleIcon className="w-14 h-14 text-[#00B4D8]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 font-outfit">
              {user?.user_metadata?.firstName} {user?.user_metadata?.lastName}
            </h3>
            <p className="text-sm text-gray-500 font-medium mt-1">{user?.email}</p>
            <span className="mt-3 px-3 py-1 bg-[#00B4D8]/10 text-[#0077B6] rounded-full text-xs font-bold uppercase tracking-wider">
              {user?.user_metadata?.role || user?.role}
            </span>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-100">
            <button 
              className={`flex-1 py-4 text-sm font-semibold transition-colors ${activeTab === 'profile' ? 'text-[#00B4D8] border-b-2 border-[#00B4D8]' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setActiveTab('profile')}
            >
              Profile
            </button>
            <button 
              className={`flex-1 py-4 text-sm font-semibold transition-colors ${activeTab === 'preferences' ? 'text-[#00B4D8] border-b-2 border-[#00B4D8]' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setActiveTab('preferences')}
            >
              Preferences
            </button>
            <button 
              className={`flex-1 py-4 text-sm font-semibold transition-colors ${activeTab === 'security' ? 'text-[#00B4D8] border-b-2 border-[#00B4D8]' : 'text-gray-500 hover:text-gray-900'}`}
              onClick={() => setActiveTab('security')}
            >
              Security
            </button>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeTab === 'profile' && (
              <div className="space-y-5 animate-in fade-in">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">First Name</label>
                  <input type="text" defaultValue={user?.user_metadata?.firstName} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Last Name</label>
                  <input type="text" defaultValue={user?.user_metadata?.lastName} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                  <input type="email" defaultValue={user?.email} disabled className="w-full px-4 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed" />
                </div>
                <button className="w-full mt-4 py-3 bg-[#00B4D8] text-white rounded-xl font-bold hover:bg-[#0077B6] transition-colors shadow-sm">
                  Save Changes
                </button>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6 animate-in fade-in">
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><BellIcon className="w-6 h-6" /></div>
                    <div>
                      <p className="font-bold text-gray-900">Email Notifications</p>
                      <p className="text-xs text-gray-500">Get updates on your requests</p>
                    </div>
                  </div>
                  <div className="w-11 h-6 bg-[#00B4D8] rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Cog6ToothIcon className="w-6 h-6" /></div>
                    <div>
                      <p className="font-bold text-gray-900">SMS Alerts</p>
                      <p className="text-xs text-gray-500">Urgent messages only</p>
                    </div>
                  </div>
                  <div className="w-11 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6 animate-in fade-in">
                <div className="p-5 border border-gray-100 rounded-2xl bg-gray-50">
                  <div className="flex items-center gap-3 mb-4">
                    <ShieldCheckIcon className="w-6 h-6 text-green-500" />
                    <p className="font-bold text-gray-900">Change Password</p>
                  </div>
                  <div className="space-y-4">
                    <input type="password" placeholder="Current Password" className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all outline-none" />
                    <input type="password" placeholder="New Password" className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-[#00B4D8]/50 focus:border-[#00B4D8] transition-all outline-none" />
                    <button className="w-full py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors shadow-sm">
                      Update Security
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileSettingsModal;
