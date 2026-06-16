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
        <button onClick={() => setIsMenuToggled((prev) => !prev)}>
          <Bars3Icon className="h-8 w-8" />
        </button>
      )}
      {/* MOBILE MENU MODAL */}
      {!isAboveMediumScreens && isMenuToggled && (
        <div className="fixed right-0 top-0 z-40 h-auto min-h-[350px] pb-8 rounded-es-3xl w-[200px] md:w-[300px] bg-secondary drop-shadow-2xl">
          {/* CLOSE ICON */}
          <div className="flex justify-end p-5 md:pr-16 sm:pt-10">
            <button onClick={() => setIsMenuToggled((prev) => !prev)}>
              <XMarkIcon className="h-10 w-10" />
            </button>
          </div>

          {/* MENU ITEMS */}
          <div className=" ml-[20%] flex flex-col items-start gap-5 text-2xl">
            <Links
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            {isAuthenticated() ? (
              <div className="mt-5 flex items-center gap-3 border-t border-gray-300 pt-5 w-[80%]">
                <button onClick={handleProfileClick} className="flex items-center gap-3 text-primary hover:text-primaryDark transition-all active:scale-95">
                  <UserCircleIcon className="w-10 h-10" />
                  <span className="font-semibold text-gray-800 text-xl">Hi, {user?.user_metadata?.firstName || 'User'}</span>
                </button>
              </div>
            ) : (
              <Button href="/login" className="mt-5 !px-8">Log In</Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
