import { Outlet } from 'react-router-dom';
import Header from '@/Components/Header/Header';
import Footer from '@/Components/Footer/Footer';
import WhatsAppButton from '@/Components/Socials/WhatsAppButton';
import useAOS from '@/Hooks/useAOS';

const RootLayout = () => {
  useAOS();

  return (
    <div className="text-brand app min-w-[280px] min-h-screen bg-background">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default RootLayout;
