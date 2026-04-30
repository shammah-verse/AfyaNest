import { descNums } from '@/Components/Shared/Consts';
import { useEffect, useState } from 'react';

type DescNumItem = {
  num: string;
  text: string;
  displayNum?: number;
};

const DescNums = () => {
  const [displayNums, setDisplayNums] = useState<DescNumItem[]>(
    descNums.map(item => ({ ...item, displayNum: 0 }))
  );

  useEffect(() => {
    const extractNumber = (str: string): number => {
      return parseInt(str.replace(/\D/g, ''), 10);
    };

    const animateNumbers = () => {
      const duration = 2000; // 2 seconds
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        setDisplayNums(descNums.map(item => {
          const num = extractNumber(item.num);
          const displayNum = Math.floor(num * progress);
          return {
            ...item,
            displayNum
          };
        }));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    };

    // Use Intersection Observer to trigger animation when visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateNumbers();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('desc-nums-section');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const extractSuffix = (str: string): string => {
    return str.replace(/\d/g, '');
  };

  return (
    <div 
      id="desc-nums-section"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 w-full"
    >
      {displayNums.map((descNum, index) => (
        <div
          className="rounded-2xl shadow-lg hover:shadow-xl p-6 md:p-8 bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] border border-[#e0f2fe] transition-all duration-500 hover:scale-105 hover:border-[#128ef3] text-center"
          key={index}
          data-aos="fade-up"
          data-aos-delay={index * 100}
          style={{
            animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
          }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-3 text-[#128ef3]">
            {descNum.displayNum}{extractSuffix(descNum.num)}
          </h3>
          <p className="text-sm md:text-base text-[#1d4d85] font-medium">{descNum.text}</p>
          <style>{`
            @keyframes slideInUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>
        </div>
      ))}
    </div>
  );
};

export default DescNums;