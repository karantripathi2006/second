import React from 'react';

const Button = ({ children, onClick, href, target, className = 'bg-teal-500 hover:bg-teal-600 text-white' }) => {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      href={href}
      target={target}
      onClick={onClick}
      className={`px-8 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 ease-out transform hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Button;
