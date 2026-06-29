import { FooterData } from '../Shared/Consts';
import ContactDiv from './ContactDiv';
import { Link } from 'react-router-dom';
import { BsFacebook, BsInstagram, BsLinkedin, BsTwitter } from 'react-icons/bs';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-[#f8fafc] to-[#e0f2fe] mt-20 pt-20 pb-8 px-6 md:px-16 border-t border-[#00B4D8]/20 font-inter overflow-hidden">
      {/* Decorative Blur Elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#00B4D8]/5 rounded-full blur-[100px] pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#0077B6]/5 rounded-full blur-[80px] pointer-events-none transform translate-x-1/3 translate-y-1/3"></div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 md:gap-16">
        <div className="flex-1 max-w-sm">
          <Link to="/" className="inline-block mb-6 group">
            <img width={140} src={FooterData.logo} alt="AfyaNest Logo" className="group-hover:opacity-80 transition-opacity transform group-hover:scale-105 duration-300" />
          </Link>
          <div className="text-gray-700 space-y-2">
            {FooterData.addresses.map((address, index) => (
              <p className="flex items-center gap-2" key={index}>
                {index === 0 ? <svg className="w-5 h-5 text-[#00B4D8]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> : <span className="w-5" />}
                {address}
              </p>
            ))}
            <p className="flex items-center gap-2 pt-2">
              <svg className="w-5 h-5 text-[#00B4D8]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              {FooterData.phone}
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-12 md:gap-24 flex-1">
          <div>
            <h3 className="font-bold text-xl text-[#0F172A] mb-6 font-outfit relative inline-block">
              Departments
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#00B4D8] rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {FooterData.departments.map((department, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-700 hover:text-[#00B4D8] transition-colors flex items-center group">
                    <span className="w-2 h-2 rounded-full bg-[#00B4D8] opacity-0 group-hover:opacity-100 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {department}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-xl text-[#0F172A] mb-6 font-outfit relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#00B4D8] rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {FooterData.links.map((link, index) => {
                const path = link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`;
                return (
                  <li key={index}>
                    <Link to={path} className="text-gray-700 hover:text-[#00B4D8] transition-colors flex items-center group">
                      <span className="w-2 h-2 rounded-full bg-[#00B4D8] opacity-0 group-hover:opacity-100 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {link}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        
        <div className="flex-1 max-w-sm">
          <ContactDiv />
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto mt-16 pt-8 border-t border-[#00B4D8]/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-gray-600 text-sm font-medium">
          &copy; {new Date().getFullYear()} AfyaNest. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#0077B6] hover:bg-[#00B4D8] hover:text-white transition-all transform hover:-translate-y-1 shadow-sm border border-[#00B4D8]/10">
            <span className="sr-only">Twitter</span>
            <BsTwitter className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#0077B6] hover:bg-[#00B4D8] hover:text-white transition-all transform hover:-translate-y-1 shadow-sm border border-[#00B4D8]/10">
            <span className="sr-only">Facebook</span>
            <BsFacebook className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#0077B6] hover:bg-[#00B4D8] hover:text-white transition-all transform hover:-translate-y-1 shadow-sm border border-[#00B4D8]/10">
            <span className="sr-only">Instagram</span>
            <BsInstagram className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#0077B6] hover:bg-[#00B4D8] hover:text-white transition-all transform hover:-translate-y-1 shadow-sm border border-[#00B4D8]/10">
            <span className="sr-only">LinkedIn</span>
            <BsLinkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
