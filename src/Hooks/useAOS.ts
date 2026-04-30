import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';

const useAOS = () => {
  const location = useLocation();

  useEffect(() => {
    // Refresh AOS when route changes
    AOS.refresh();
  }, [location.pathname]);

  useEffect(() => {
    // Initial AOS refresh
    AOS.refresh();
  }, []);
};

export default useAOS;
