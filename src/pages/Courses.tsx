import React from 'react';
import { useNavigate } from 'react-router-dom';

import { GlitchTitle } from '../components/GlitchTitle';

export const Courses: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen pt-10 px-8 flex flex-col items-center">
      <GlitchTitle text="COURSES" className="text-3xl md:text-5xl mb-4" />
      <div className="text-gray-500 font-mono text-xs uppercase tracking-widest text-center max-w-xl">
        SYSTEM NOTICE: COURSE MODULE ONLINE. NO COURSES CURRENTLY AVAILABLE.
      </div>
    </div>
  );
};
