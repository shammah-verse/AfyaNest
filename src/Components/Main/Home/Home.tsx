import DescNums from './DescNums';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 1. Fullscreen Hero Section */}
      <section className="w-[100vw] relative left-1/2 -translate-x-1/2 min-h-screen min-h-[100dvh] overflow-hidden flex items-center justify-center bg-brand">
        
        {/* Background Video with gradient overlay */}
        <div 
          className="absolute inset-0 z-0 scale-110" 
          style={{ transform: `translateY(${offsetY * 0.4}px)` }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src="/heroVideo.mp4" type="video/mp4" />
          </video>
          {/* Modern gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand/90 via-brand/70 to-transparent"></div>
        </div>

        {/* Content Layout */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-start justify-center text-left pt-4 sm:pt-24 md:pt-28">
          <div className="max-w-2xl" data-aos="fade-up" data-aos-duration="1000">
            
            <div className="inline-flex items-center space-x-2 bg-[#00B4D8]/20 text-[#90E0EF] px-4 py-2 rounded-full mb-6 text-sm font-semibold border border-[#00B4D8]/30">
              <span className="w-2 h-2 rounded-full bg-[#00B4D8] animate-pulse"></span>
              <span>Professional Care, Delivered</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight font-outfit mb-6">
              Compassionate care, <span className="text-[#00B4D8]">at your doorstep.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-200 font-inter mb-10 leading-relaxed max-w-xl">
              AfyaNest connects families with verified nurses and caregivers for personalized, trustworthy in-home health support.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-start">
              <Link to="/request-care" className="px-8 py-4 bg-[#00B4D8] text-white font-bold rounded-full shadow-lg hover:bg-[#0077B6] hover:-translate-y-1 hover:shadow-xl active:scale-95 transition-all duration-300 text-center flex items-center justify-center">
                Request Care
              </Link>
              <Link to="/register" className="px-8 py-4 bg-white/10 text-white backdrop-blur-md font-bold rounded-full shadow-lg border border-white/20 hover:bg-white/20 hover:-translate-y-1 hover:shadow-xl active:scale-95 transition-all duration-300 text-center flex items-center justify-center">
                Join as a Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative z-20 w-full bg-white py-12 md:py-20 px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-7xl" data-aos="fade-up" data-aos-duration="1000">
          <DescNums />
        </div>
      </section>
    </>
  );
};

export default Home;