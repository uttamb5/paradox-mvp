import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AutoSaveIndicator from './AutoSaveIndicator';
import ProgressBar from './ProgressBar';

const OnboardingLayout = ({ children, currentStep, totalSteps, stepTitles }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-background-dark text-slate-100 font-display flex flex-col p-4 overflow-x-hidden">
      {/* Header */}
      <header className="flex items-center justify-between mb-4 shrink-0">
        <Link to="/" className="flex items-center gap-3 no-underline hover:opacity-80 transition-opacity">
          <div className="size-10 rounded-lg bg-white/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-2xl">blur_on</span>
          </div>
          <div>
            <p className="text-lg font-black leading-none tracking-tight text-white">PARADOX</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Enterprise Onboarding</p>
          </div>
        </Link>
        <AutoSaveIndicator />
      </header>

      {/* Progress */}
      <div className="max-w-3xl mx-auto w-full mb-6 px-4">
        <ProgressBar
          currentStep={currentStep}
          totalSteps={totalSteps}
          stepTitles={stepTitles}
        />
      </div>

      {/* Content */}
      <main className="flex-1 flex items-start justify-center pb-4">
        <div className="w-full max-w-2xl">
          {children}
        </div>
      </main>

      {/* Footer / Copyright */}
      <footer className="shrink-0 text-center py-4">
        <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">
          Confidential &copy; 2026 Strategy & Corporate Development
        </p>
      </footer>
    </div>
  );
};

export default OnboardingLayout;
