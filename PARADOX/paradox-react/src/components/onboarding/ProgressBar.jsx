import React from 'react';
import { Check } from 'lucide-react';

const ProgressBar = ({ currentStep, totalSteps, stepTitles }) => {
  const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="w-full mb-4">
      <div className="flex justify-between mb-4 relative py-10">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border-dark -translate-y-1/2 z-0" />
        <div
          className="absolute top-1/2 left-0 h-0.5 bg-accent-baseline -translate-y-1/2 z-0 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />

        {Array.from({ length: totalSteps }).map((_, i) => {
          const stepNum = i + 1;
          const isCompleted = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          const isEven = i % 2 === 0;

          return (
            <div key={stepNum} className="relative z-10 flex flex-col items-center">
              <div
                className={`size-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isCompleted
                  ? 'bg-accent-baseline border-accent-baseline text-white'
                  : isActive
                    ? 'bg-background-dark border-accent-baseline text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                    : 'bg-background-dark border-border-dark text-slate-500'
                  }`}
              >
                {isCompleted ? <Check className="size-5" /> : stepNum}
              </div>
              <span className={`absolute ${isEven ? 'top-11' : 'bottom-11'} text-[10px] uppercase tracking-widest font-bold whitespace-nowrap ${isActive ? 'text-white' : 'text-slate-500'
                }`}>
                {stepTitles[i]}
              </span>
            </div>
          );
        })}
      </div>
      <div className="text-center mt-6">
        <p className="text-xs text-slate-400 font-medium">
          Screen {currentStep} of {totalSteps}: <span className="text-slate-100">{stepTitles[currentStep - 1]}</span>
        </p>
      </div>
    </div>
  );
};

export default ProgressBar;
