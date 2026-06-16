import { Outlet } from 'react-router-dom';
import Header from '@/Components/Header/Header';
import Footer from '@/Components/Footer/Footer';
import WhatsAppButton from '@/Components/Socials/WhatsAppButton';
import ChatbotButton from '@/Components/Socials/ChatbotButton';
import useAOS from '@/Hooks/useAOS';

const RootLayout = () => {
  useAOS();

  return (
    <div className="text-brand app min-w-[280px] min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ChatbotButton />
    </div>
  );
};

export default RootLayout;
