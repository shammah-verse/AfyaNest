import { DoctorsData } from '@/Components/Shared/Consts';
import SectionWrapper from '../SectionWrapper';
import Doctor from './Doctor';

const Doctors = () => {
  return (
    <SectionWrapper id="doctors">
      <h3 className="text-4xl font-bold text-center mb-20" data-aos="fade-down">
        {DoctorsData.heading}
      </h3>
      <div className="flex justify-between gap-10 overflow-auto px-5 md:p-0">
        {DoctorsData.doctors.map((doctor, index) => (
          <Doctor key={index} doc={doctor} />
        ))}
      </div>
      
      {/* Who We Are Section */}
      <div className="mt-20 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        {/* Image on Left */}
        <div className="w-full md:w-1/2 flex-shrink-0" data-aos="fade-right">
          <img className="w-full h-auto rounded-lg shadow-lg" src={DoctorsData.img} alt="Who We Are" />
        </div>
        
        {/* Content on Right */}
        <div className="w-full md:w-1/2" data-aos="fade-left">
          <h4 className="text-3xl tracking-wider font-bold mb-6">
            {DoctorsData.heading2}
          </h4>
          <div className="text-xs sm:text-base md:text-lg text-gray-700 leading-relaxed">
            {DoctorsData.desc}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Doctors;
