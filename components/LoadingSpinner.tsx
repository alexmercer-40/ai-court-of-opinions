
import React from 'react';

const LoadingSpinner: React.FC<{ size?: number }> = ({ size = 8 }) => {
  return (
    <div className={`w-${size} h-${size} animate-spin rounded-full border-4 border-slate-400 border-t-sky-500`}></div>
  );
};

export default LoadingSpinner;
