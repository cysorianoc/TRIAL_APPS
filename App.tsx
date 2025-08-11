import React, { useState, useMemo } from 'react';
import { FoundationType, type InputParams, type CalculationResults } from './types';
import { calculateBearingCapacity } from './services/bearingCapacityCalculator';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ResultsDisplay from './components/ResultsDisplay';
import Footer from './components/Footer';

function App() {
  const [inputs, setInputs] = useState<InputParams>({
    foundationType: FoundationType.SQUARE,
    width: 2,
    depth: 1,
    cohesion: 10,
    phi: 20,
    unitWeight: 18,
    waterTableDepth: 5,
    safetyFactor: 3,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: name === 'foundationType' ? value : parseFloat(value),
    }));
  };

  const results: CalculationResults | null = useMemo(() => {
    try {
      // Basic validation to prevent calculation with invalid numbers
      const allInputsValid = Object.values(inputs).every(val => typeof val === 'string' || !isNaN(val));
      if (!allInputsValid || inputs.width <= 0 || inputs.safetyFactor <= 0) {
        return null;
      }
      return calculateBearingCapacity(inputs);
    } catch (error) {
      console.error("Calculation error:", error);
      return null;
    }
  }, [inputs]);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <InputForm inputs={inputs} onInputChange={handleInputChange} />
          </div>
          <div className="lg:col-span-3">
            <ResultsDisplay results={results} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;