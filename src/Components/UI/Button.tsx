import React from 'react';
import { useNavigate } from 'react-router-dom';

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
};

const Button = ({ children, onClick, href, className = '' }: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (href) {
      navigate(href);
    }
  };

  return (
    <button 
      onClick={handleClick}
      className={`bg-primary transition hover:bg-[#158ace] px-4 py-1.5 shadow-lg rounded-3xl text-white flex-1 min-w-[110px] ${className}`}
    >
      {children}
    </button>
  );

};

export default Button;

