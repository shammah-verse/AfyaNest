import { Bars3Icon, XMarkIcon } from '@heroicons/react/20/solid';
import { SelectedPage } from '@/Components/Shared/Types';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { UserCircleIcon, ArrowRightOnRectangleIcon, Cog6ToothIcon, MoonIcon, Squares2X2Icon } from '@heroicons/react/24/outline';
import { supabase } from '@/lib/supabaseClient';

import useMediaQuery from '@/Hooks/useMediaQuery';

import Links from './Links';
import Button from '../UI/Button';
import ProfileSettingsModal from './ProfileSettingsModal';

type Props = {
  flexBetween: string;
  selectedPage: SelectedPage;
  setSelectedPage: (value: SelectedPage) => void;
};

const NavBar = ({ flexBetween, selectedPage, setSelectedPage }: Props) => {
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isAboveMediumScreens = useMediaQuery('(min-width: 900px)');
  
  const { isAuthenticated, user, isSpecialist, logout } = authStore();
  const navigate = useNavigate();

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProfileClick = () => {
    setIsMenuToggled(false);
    setIsDropdownOpen(false);
    if (isSpecialist()) {
      navigate('/specialist/dashboard');
    } else {
      navigate('/client/dashboard');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    logout();
    setIsDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav>
      {isAboveMediumScreens && (
        <div className={`${flexBetween} lg:gap-28 gap-20`}>
          <div className={`${flexBetween} gap-16`}>
            <Links
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
          </div>
          {isAuthenticated() ? (
            <div className="relative" ref={dropdownRef}>
              <div 
                className="flex items-center gap-3 bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full border border-gray-200/50 shadow-sm cursor-pointer hover:bg-white/80 transition-all"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <span className="font-semibold text-gray-800 text-sm">Hi, {user?.user_metadata?.firstName || 'User'}</span>
                <UserCircleIcon className="w-8 h-8 text-[#00B4D8]" />
              </div>
              
              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-2 border-b border-gray-50">
                    <p className="text-sm font-bold text-gray-900 truncate">{user?.email}</p>
                    <p className="text-xs text-gray-500 capitalize">{user?.user_metadata?.role?.toLowerCase() || 'User'}</p>
                  </div>
                  
                  <div className="py-2">
                    <button onClick={handleProfileClick} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#00B4D8] flex items-center gap-2 transition-colors">
                      <Squares2X2Icon className="w-5 h-5" /> Dashboard
                    </button>
                    {user?.user_metadata?.role === 'CLIENT' && (
                      <button onClick={() => { setIsDropdownOpen(false); setIsProfileModalOpen(true); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#00B4D8] flex items-center gap-2 transition-colors">
                        <Cog6ToothIcon className="w-5 h-5" /> Profile Settings
                      </button>
                    )}
                    <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors justify-between">
                      <div className="flex items-center gap-2"><MoonIcon className="w-5 h-5" /> Dark Mode</div>
                      <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Soon</span>
                    </button>
                  </div>
                  
                  <div className="border-t border-gray-50 py-2">
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors">
                      <ArrowRightOnRectangleIcon className="w-5 h-5" /> Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Button href="/login">Log In</Button>
          )}
        </div>
      )}
      {!isAboveMediumScreens && (
        <button 
          className="relative p-2 rounded-lg bg-gray-100/50 hover:bg-gray-200/50 active:scale-95 transition-all duration-200"
          onClick={() => setIsMenuToggled((prev) => !prev)}
        >
          {isMenuToggled ? (
            <XMarkIcon className="h-7 w-7 text-gray-800" />
          ) : (
            <Bars3Icon className="h-7 w-7 text-gray-800" />
          )}
        </button>
      )}
      {/* MOBILE MENU DROPDOWN */}
      {!isAboveMediumScreens && isMenuToggled && (
        <div className="absolute right-4 top-20 z-50 p-5 rounded-2xl w-[220px] bg-white shadow-xl border border-gray-100 flex flex-col gap-4">
          <div className="flex flex-col items-start gap-4 text-lg">
            <Links
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            {isAuthenticated() ? (
              <div className="mt-2 w-full pt-4 border-t border-gray-100 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-gray-800 mb-2">
                  <UserCircleIcon className="w-8 h-8 text-[#00B4D8]" />
                  <span className="font-semibold text-base">Hi, {user?.user_metadata?.firstName || 'User'}</span>
                </div>
                <button onClick={handleProfileClick} className="w-full text-left py-2 text-gray-700 hover:text-[#00B4D8] flex items-center gap-2 font-medium">
                  <Squares2X2Icon className="w-5 h-5" /> Dashboard
                </button>
                {user?.user_metadata?.role === 'CLIENT' && (
                  <button onClick={() => { setIsMenuToggled(false); setIsProfileModalOpen(true); }} className="w-full text-left py-2 text-gray-700 hover:text-[#00B4D8] flex items-center gap-2 font-medium">
                    <Cog6ToothIcon className="w-5 h-5" /> Profile Settings
                  </button>
                )}
                <button onClick={handleLogout} className="w-full text-left py-2 text-red-600 hover:text-red-700 flex items-center gap-2 font-medium">
                  <ArrowRightOnRectangleIcon className="w-5 h-5" /> Log out
                </button>
              </div>
            ) : (
              <Button href="/login" className="mt-2 w-full text-center">Log In</Button>
            )}
          </div>
        </div>
      )}
      
      {/* Profile Settings Modal */}
      <ProfileSettingsModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
      />
    </nav>
  );
};

export default NavBar;
