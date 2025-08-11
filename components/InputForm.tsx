import React from 'react';
import { type InputParams, FoundationType } from '../types';
import { InfoIcon } from './icons/InfoIcon';

interface InputFormProps {
  inputs: InputParams;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const InputField: React.FC<{
    label: string;
    name: keyof InputParams;
    value: number | string;
    unit: string;
    tooltip: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    min?: number;
    max?: number;
    step?: number;
}> = ({ label, name, value, unit, tooltip, onChange, min = 0, max, step = 0.1 }) => (
    <div className="mb-4">
        <label htmlFor={name} className="flex items-center text-sm font-medium text-slate-300 mb-1">
            {label}
            <div className="group relative flex ml-1.5">
                <InfoIcon />
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 w-48 p-2 bg-slate-700 text-slate-200 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                    {tooltip}
                </div>
            </div>
        </label>
        <div className="relative">
            <input
                type="number"
                id={name}
                name={name}
                value={value}
                onChange={e => onChange(e)}
                min={min}
                max={max}
                step={step}
                className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 pr-16 text-slate-100 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
            />
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 text-sm">{unit}</span>
        </div>
    </div>
);


const InputForm: React.FC<InputFormProps> = ({ inputs, onInputChange }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-700">
      <h2 className="text-lg font-bold text-sky-400 mb-4 border-b border-slate-700 pb-2">Input Parameters</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <div>
          <h3 className="text-md font-semibold text-slate-200 mt-2 mb-3">Foundation</h3>
          <div className="mb-4">
              <label htmlFor="foundationType" className="block text-sm font-medium text-slate-300 mb-1">Foundation Type</label>
              <select
                  id="foundationType"
                  name="foundationType"
                  value={inputs.foundationType}
                  onChange={onInputChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-slate-100 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
              >
                  <option value={FoundationType.STRIP}>Strip</option>
                  <option value={FoundationType.SQUARE}>Square</option>
                  <option value={FoundationType.CIRCULAR}>Circular</option>
              </select>
          </div>

          <InputField label="Width / Diameter (B)" name="width" value={inputs.width} unit="m" tooltip="Width of the foundation (or diameter for circular)." onChange={onInputChange} />
          <InputField label="Depth (Df)" name="depth" value={inputs.depth} unit="m" tooltip="Depth of the foundation base from the ground surface." onChange={onInputChange} />
        </div>
        
        <div>
          <h3 className="text-md font-semibold text-slate-200 mt-2 mb-3">Soil & Water</h3>
          <InputField label="Cohesion (c)" name="cohesion" value={inputs.cohesion} unit="kPa" tooltip="The cohesion of the soil." onChange={onInputChange} />
          <InputField label="Friction Angle (φ)" name="phi" value={inputs.phi} unit="°" tooltip="The angle of internal friction of the soil." onChange={onInputChange} max={60} step={1}/>
          <InputField label="Unit Weight (γ)" name="unitWeight" value={inputs.unitWeight} unit="kN/m³" tooltip="The bulk unit weight of the soil." onChange={onInputChange} />
          <InputField label="Water Table Depth (Dw)" name="waterTableDepth" value={inputs.waterTableDepth} unit="m" tooltip="Depth of the water table from the ground surface." onChange={onInputChange} />
        </div>
      </div>
      
      <div className="mt-4 border-t border-slate-700 pt-4">
         <h3 className="text-md font-semibold text-slate-200 mb-3">Analysis</h3>
         <InputField label="Factor of Safety (FS)" name="safetyFactor" value={inputs.safetyFactor} unit="" tooltip="The factor of safety to be applied to the ultimate bearing capacity." onChange={onInputChange} min={1} />
      </div>

    </div>
  );
};

export default InputForm;