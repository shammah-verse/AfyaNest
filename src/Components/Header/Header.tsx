import Logo from '@/assets/Images/Logo.png';
import { Link } from 'react-router-dom';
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
        isTopOfPage ? 'bg-transparent py-6' : 'bg-white/80 backdrop-blur-md shadow-sm py-4'
      } transition-all duration-300 fixed top-0 z-30 w-full px-4 md:px-16`}
    >
      <Link to="/" className="flex items-center gap-2 sm:gap-3 cursor-pointer hover:opacity-80 transition-opacity">
        <img className="w-8 sm:w-12 md:w-14" src={Logo} alt="Logo" />
        <span className="hidden sm:inline font-bold text-lg sm:text-xl md:text-2xl bg-gradient-to-r from-primary to-primaryDark bg-clip-text text-transparent">AfyaNest</span>
      </Link>
      <NavBar
        flexBetween={flexBetween}
        selectedPage={selectedPage}
        setSelectedPage={setSelectedPage}
      />
    </div>
  );
};

export default Header;
