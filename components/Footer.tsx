import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-12 py-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
        <p>
          This calculator is for educational and illustrative purposes only. The results are based on Terzaghi's bearing capacity theory.
        </p>
        <p>
          Always consult a qualified geotechnical engineer for professional design and analysis.
        </p>
      </div>
    </footer>
  );
};

export default Footer;