import { Bars3Icon, XMarkIcon } from '@heroicons/react/20/solid';
import { SelectedPage } from '@/Components/Shared/Types';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { UserCircleIcon } from '@heroicons/react/24/outline';

import useMediaQuery from '@/Hooks/useMediaQuery';

import Links from './Links';
import Button from '../UI/Button';
type Props = {
  flexBetween: string;
  selectedPage: SelectedPage;
  setSelectedPage: (value: SelectedPage) => void;
};

const NavBar = ({ flexBetween, selectedPage, setSelectedPage }: Props) => {
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);
  const isAboveMediumScreens = useMediaQuery('(min-width: 900px)');
  
  const { isAuthenticated, user, isSpecialist } = authStore();
  const navigate = useNavigate();

  const handleProfileClick = () => {
    setIsMenuToggled(false);
    if (isSpecialist()) {
      navigate('/specialist/dashboard');
    } else {
      navigate('/client/dashboard');
    }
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
            <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full border border-gray-200/50 shadow-sm">
              <span className="font-semibold text-gray-800 text-sm">Hi, {user?.user_metadata?.firstName || 'User'}</span>
              <button onClick={handleProfileClick} className="text-primary hover:text-primaryDark hover:scale-110 transition-all duration-300">
                <UserCircleIcon className="w-8 h-8" />
              </button>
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
              <div className="mt-2 w-full pt-4 border-t border-gray-100">
                <button onClick={handleProfileClick} className="flex items-center gap-2 text-primary hover:text-primaryDark w-full text-left">
                  <UserCircleIcon className="w-8 h-8" />
                  <span className="font-semibold text-gray-800 text-base">Hi, {user?.user_metadata?.firstName || 'User'}</span>
                </button>
              </div>
            ) : (
              <Button href="/login" className="mt-2 w-full text-center">Log In</Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
