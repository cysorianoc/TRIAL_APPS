import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b border-slate-700">
          <div className="flex items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h-1m-1-6v1M5 12H4m1-6V5m14 7v1m-5-7h1M5 18v-1m14 1h-1M5 11h1m8-5v1m4 6h1m-5 5v1m-5-5h1m-1 5h-1" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 10h18M3 3h18" />
             </svg>
            <h1 className="text-xl md:text-2xl font-bold text-slate-100">
              Bearing Capacity Calculator
            </h1>
          </div>
           <p className="text-sm text-slate-400 hidden md:block">Terzaghi's Theory</p>
        </div>
      </div>
    </header>
  );
};

export default Header;