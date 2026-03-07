import React from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelection = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-dark text-white flex items-center justify-center p-8">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        <button
          onClick={() => navigate('/onboarding/fibra-exec/step-1')}
          className="glass-card p-12 hover:border-accent-baseline transition-all group text-left"
        >
          <div className="size-16 bg-accent-baseline/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-4xl text-accent-baseline">account_balance</span>
          </div>
          <h2 className="text-2xl font-black mb-2">FIBRA Executive</h2>
          <p className="text-slate-400 text-sm">Portfolio management, capital allocation, and internal governance.</p>
        </button>
        <button
          onClick={() => navigate('/onboarding/regulator/step-1')}
          className="glass-card p-12 hover:border-accent-stressed transition-all group text-left"
        >
          <div className="size-16 bg-accent-stressed/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-4xl text-accent-stressed">policy</span>
          </div>
          <h2 className="text-2xl font-black mb-2">Regulator</h2>
          <p className="text-slate-400 text-sm">Market oversight, systemic risk monitoring, and enforcement.</p>
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;
