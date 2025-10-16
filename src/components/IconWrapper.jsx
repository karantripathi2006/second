import React from 'react';

const IconWrapper = ({ children, className }) => (
  <div className={`p-3 bg-teal-500/10 text-teal-400 rounded-xl ${className}`}>
    {children}
  </div>
);

export default IconWrapper;
