import React, { useState } from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { AreaChart, BarChart2, PieChart, Activity, Shield, TrendingDown } from 'lucide-react';

const FIBRA_EXEC_STEPS = [
    'Role & Context',
    'Governance',
    'Health Priorities',
    'Capital Planning',
    'Risk & Compliance',
    'Communication',
    'Data & Teams',
    'Completion'
];

const AVAILABLE_KPIS = [
    { id: 'yield', name: 'Portfolio Yield', icon: TrendingDown, desc: 'Annualized distribution yield vs NAV' },
    { id: 'occupancy', name: 'Occupancy Rate', icon: Activity, desc: 'Portfolio weighted-average occupancy' },
    { id: 'leverage', name: 'LTV Ratio', icon: Shield, desc: 'Loan-to-Value regulatory ratio' },
    { id: 'concentration', name: 'Concentration', icon: PieChart, desc: 'Geo, Sector, and Tenant limits' },
    { id: 'noi', name: 'NOI Growth', icon: AreaChart, desc: 'Net Operating Income variance' },
    { id: 'cap_rate', name: 'Cap Rate', icon: BarChart2, desc: 'Weighted average cap rate' }
];

const Screen3 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/fibra-exec/step-4');
        }
    };

    const validate = () => {
        const kpis = formData.monitored_kpis || [];
        return kpis.length >= 3 && kpis.length <= 7;
    };

    const toggleKPI = (kpiId) => {
        const current = formData.monitored_kpis || [];
        const next = current.includes(kpiId)
            ? current.filter(id => id !== kpiId)
            : [...current, kpiId];
        updateFormData({ monitored_kpis: next });
    };

    return (
        <OnboardingLayout currentStep={3} totalSteps={8} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Portfolio Health Monitoring</h2>
                <p className="text-slate-400 text-sm mb-4">Configure your dashboard KPI tiles with custom thresholds for automated alerting.</p>

                <div className="space-y-6">
                    {/* KPI Selection */}
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Select 3-7 Core KPIs</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {AVAILABLE_KPIS.map(kpi => {
                                const isSelected = formData.monitored_kpis?.includes(kpi.id);
                                return (
                                    <button
                                        key={kpi.id}
                                        onClick={() => toggleKPI(kpi.id)}
                                        className={`flex items-start gap-4 p-4 rounded-xl border transition-all text-left ${isSelected ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                            }`}
                                    >
                                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-accent-baseline text-white' : 'bg-white/5 text-slate-500'}`}>
                                            <kpi.icon className="size-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-200">{kpi.name}</p>
                                            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tight leading-tight mt-1">{kpi.desc}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Threshold Configurator Preview */}
                    {formData.monitored_kpis?.length > 0 && (
                        <section className="bg-white/3 border border-border-dark rounded-xl p-5">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400">Threshold Configuration</h3>
                                <span className="text-[10px] bg-accent-baseline/20 text-accent-baseline px-2 py-0.5 rounded font-bold uppercase">Mock Data</span>
                            </div>

                            <div className="space-y-6">
                                {AVAILABLE_KPIS.filter(kpi => formData.monitored_kpis.includes(kpi.id)).map(kpi => (
                                    <div key={kpi.id} className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-bold text-slate-300">{kpi.name}</p>
                                            <div className="flex gap-2">
                                                <div className="flex flex-col items-center">
                                                    <span className="text-[8px] text-slate-500 font-bold uppercase mb-1">Target</span>
                                                    <input type="text" className="w-16 bg-white/5 border border-border-dark rounded px-2 py-1 text-[10px] text-center" placeholder="5.5%" />
                                                </div>
                                                <div className="flex flex-col items-center">
                                                    <span className="text-[8px] text-slate-500 font-bold uppercase mb-1">Warning</span>
                                                    <input type="text" className="w-16 bg-white/5 border border-border-dark rounded px-2 py-1 text-[10px] text-center" placeholder="5.2%" />
                                                </div>
                                                <div className="flex flex-col items-center">
                                                    <span className="text-[8px] text-slate-500 font-bold uppercase mb-1">Critical</span>
                                                    <input type="text" className="w-16 bg-white/5 border border-border-dark rounded px-2 py-1 text-[10px] text-center" placeholder="5.0%" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden flex">
                                            <div className="h-full bg-accent-accel w-[60%]" />
                                            <div className="h-full bg-accent-stressed w-[15%]" />
                                            <div className="h-full bg-rose-500 w-[25%]" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Hard Regulatory Caps */}
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Hard Regulatory Caps</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Max Leverage (LTV)</label>
                                <input type="number" className="onboarding-input" defaultValue={60} />
                                <p className="text-[9px] text-slate-600 font-bold italic">CNBV limit: 65%</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Geo Concentration</label>
                                <input type="number" className="onboarding-input" defaultValue={45} />
                                <p className="text-[9px] text-slate-600 font-bold italic">Max single market</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sector Concentration</label>
                                <input type="number" className="onboarding-input" defaultValue={50} />
                                <p className="text-[9px] text-slate-600 font-bold italic">Max single sector</p>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/fibra-exec/step-2')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Capital Planning
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen3;
