import Logo from '@/assets/Images/Logo.png';
import NavBar from './NavBar';
import { useState, useEffect } from 'react';
import { SelectedPage } from '@/Components/Shared/Types';

const Header = () => {
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(
    SelectedPage.Home
  );
  const [isTopOfPage, setIsTopOfPage] = useState<boolean>(true);
  const flexBetween = 'flex items-center justify-between';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsTopOfPage(true);
        setSelectedPage(SelectedPage.Home);
      }
      if (window.scrollY !== 0) setIsTopOfPage(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`${flexBetween} ${
        isTopOfPage ? '' : 'bg-[#84ceff]'
      } transition fixed top-0 z-30 w-full p-4 md:px-16 md:py-5`}
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <img className="w-8 sm:w-12 md:w-14" src={Logo} alt="Logo" />
        <span className="hidden sm:inline font-bold text-lg sm:text-xl md:text-2xl bg-gradient-to-r from-[#128ef3] to-[#0075d4] bg-clip-text text-transparent">AfyaNest</span>
      </div>
      <NavBar
        flexBetween={flexBetween}
        selectedPage={selectedPage}
        setSelectedPage={setSelectedPage}
      />
    </div>
  );
};

export default Header;
