import Button from '@/Components/UI/Button';
import DescNums from './DescNums';

const Home = () => {
  return (
    <>
      {/* 1. Fullscreen Hero Section - Full Bleed Override */}
      <section className="w-[100vw] relative left-1/2 -translate-x-1/2 min-h-screen min-h-[100dvh] overflow-hidden flex items-center justify-center pt-16 md:pt-0">
        
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/heroVideo.mp4" type="video/mp4" />
        </video>

        {/* Overlay for better mobile visibility */}
        <div className="absolute inset-0 bg-white/50 sm:bg-white/40 md:bg-white/35 z-10 pointer-events-none"></div>

        {/* Content Layout */}
        {/* Added mx-auto and max-w-7xl here to keep text aligned with the navbar above it */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-start">
          <div className="max-w-sm md:max-w-md lg:max-w-2xl tracking-wider md:tracking-normal text-left" data-aos="fade-right" data-aos-duration="1000">
            
            <h1 className="text-3xl sm:text-4xl lg:text-7xl font-extrabold text-[#2c4c7c] drop-shadow-lg">
              Compassionate care, at your doorstep.
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl my-10 text-[#2c4c7c] font-semibold drop-shadow-md">
              AfyaNest connects families with verified nurses and caregivers for personalized, trustworthy in-home health support.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-row flex-wrap gap-3 sm:gap-4 justify-start">
              <Button href="/request-care">Request Care</Button>
              <Button href="/register">Join as a Specialist</Button>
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