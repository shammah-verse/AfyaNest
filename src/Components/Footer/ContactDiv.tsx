import SocialsDiv from '../Socials/SocialsDiv';
import Input from '../UI/Input';

const ContactDiv = () => {
  return (
    <div className="w-full">
      <h3 className="font-bold text-xl text-[#0F172A] mb-6 font-outfit relative inline-block">
        Stay Connected
        <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#00B4D8] rounded-full"></span>
      </h3>
      <p className="text-gray-700 font-medium mb-4 leading-relaxed">
        Have something to talk about with our professionals? Connect with us!
      </p>
      <div className="flex shadow-sm rounded-xl overflow-hidden mt-4 bg-white border border-gray-100">
        <input 
          type="email" 
          placeholder="Your Email Address" 
          className="flex-1 px-4 py-3 outline-none text-sm text-gray-700 bg-transparent w-full"
        />
        <button className="bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white px-5 py-3 font-bold text-sm hover:from-[#0077B6] hover:to-[#023E8A] transition-colors whitespace-nowrap">
          Subscribe
        </button>
      </div>
      <div className="hidden">
        <SocialsDiv />
        <Input placeholder="Your Email" />
      </div>
    </div>
  );
};

export default ContactDiv;
