import React from 'react';
import type { CalculationResults } from '../types';

interface ResultsDisplayProps {
  results: CalculationResults | null;
}

const ResultRow: React.FC<{ label: string; value: number | string; unit: string; className?: string }> = ({ label, value, unit, className = '' }) => (
  <div className={`flex justify-between items-baseline py-3 px-4 ${className}`}>
    <span className="text-slate-300">{label}</span>
    <span className="font-mono font-semibold text-slate-100">{value} <span className="text-xs text-slate-400">{unit}</span></span>
  </div>
);

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  const format = (num: number) => num.toFixed(2);

  return (
    <div className="bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-700 h-full">
      <h2 className="text-lg font-bold text-sky-400 mb-4 border-b border-slate-700 pb-2">Calculation Results</h2>
      {results ? (
        <div>
          <div className="bg-slate-900/50 rounded-lg p-6 my-4 text-center">
            <p className="text-sm text-sky-300 uppercase tracking-wider">Allowable Bearing Capacity (q_all)</p>
            <p className="text-4xl lg:text-5xl font-bold text-white my-2">
              {format(results.allowableBearingCapacity)}
            </p>
            <p className="text-lg text-slate-400">kPa</p>
          </div>

          <div className="bg-slate-700/30 rounded-lg overflow-hidden">
            <ResultRow label="Ultimate Bearing Capacity (q_ult)" value={format(results.ultimateBearingCapacity)} unit="kPa" className="bg-slate-700/50" />
            <div className="p-4">
              <h3 className="text-md font-semibold text-slate-200 mt-2 mb-2 px-4">Intermediate Values</h3>
              <div className="text-sm rounded-lg overflow-hidden bg-slate-800/40">
                <ResultRow label="Bearing Capacity Factor (Nc)" value={format(results.Nc)} unit="" />
                <ResultRow label="Bearing Capacity Factor (Nq)" value={format(results.Nq)} unit="" className="bg-slate-700/20"/>
                <ResultRow label="Bearing Capacity Factor (Nγ)" value={format(results.Ngamma)} unit="" />
                <ResultRow label="Effective Overburden Pressure (q)" value={format(results.q)} unit="kPa" className="bg-slate-700/20"/>
                <ResultRow label="Effective Unit Weight (γ_eff)" value={format(results.gammaEffective)} unit="kN/m³" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-full min-h-[300px] bg-slate-800 rounded-lg">
          <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h3m-3-10h.01M9 10h.01M12 10h.01M15 10h.01M9 14h.01M12 14h.01M15 14h.01M4 7v10a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2z" />
            </svg>
            <p className="mt-4 text-slate-400">Results will be displayed here.</p>
            <p className="text-sm text-slate-500">Adjust the input parameters to start.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;