import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Activity, AlertTriangle, TrendingUp, ShieldAlert } from 'lucide-react';

const REGULATOR_STEPS = [
    'Authority ID',
    'Frameworks',
    'Data Access',
    'Risk Monitoring',
    'Enforcement',
    'Reporting',
    'Audit Logs',
    'Integration',
    'Completion'
];

const Screen4 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/regulator/step-5');
        }
    };

    const validate = () => {
        return (
            formData.monitored_risk_indicators?.length >= 2 &&
            formData.alert_sensitivity &&
            formData.systemic_ltv_cap
        );
    };

    const toggleIndicator = (id) => {
        const current = formData.monitored_risk_indicators || [];
        const next = current.includes(id)
            ? current.filter(item => item !== id)
            : [...current, id];
        updateFormData({ monitored_risk_indicators: next });
    };

    return (
        <OnboardingLayout currentStep={4} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">Systemic Risk Monitoring Parameters</h2>
                <p className="text-slate-400 text-sm mb-8">Configure the analytical parameters and automated flag sensitivity for systemic risk identification.</p>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Core Risk Indicators (Select Min 2)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {[
                                { id: 'aggregate_ltv', label: 'Aggregate Market LTV', icon: TrendingUp },
                                { id: 'sector_concentration', label: 'Systemic Sector Concentration', icon: Activity },
                                { id: 'liquidity_gap', label: 'Liquidity Mismatch (ALM)', icon: AlertTriangle },
                                { id: 'counterparty_risk', label: 'Top-10 Counterparty Alpha', icon: ShieldAlert }
                            ].map(opt => {
                                const isSelected = formData.monitored_risk_indicators?.includes(opt.id);
                                return (
                                    <button
                                        key={opt.id}
                                        onClick={() => toggleIndicator(opt.id)}
                                        className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${isSelected ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                            }`}
                                    >
                                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-accent-stressed text-white' : 'bg-white/5 text-slate-500'}`}>
                                            <opt.icon className="size-5" />
                                        </div>
                                        <span className="text-sm font-bold text-slate-200">{opt.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Alert Sensitivity</h3>
                            <div className="space-y-3">
                                {[
                                    { id: 'STRICT', label: 'Strict Oversite', desc: 'Alert on any 1bp variance above limit' },
                                    { id: 'BALANCED', label: 'Standard Compliance', desc: 'Alert on 50bp variance (industry avg)' },
                                    { id: 'MACRO', label: 'Macro Focus', desc: 'Alert on 100bp+ systemic shifts' }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.alert_sensitivity === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark'
                                        }`}>
                                        <input
                                            type="radio"
                                            className="size-4 border-border-dark bg-transparent text-accent-stressed"
                                            checked={formData.alert_sensitivity === opt.id}
                                            onChange={() => updateFormData({ alert_sensitivity: opt.id })}
                                        />
                                        <div>
                                            <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                            <p className="text-[10px] text-slate-500 uppercase font-bold">{opt.desc}</p>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Hard Systemic Caps</h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <label className="text-xs font-semibold text-slate-500">Max Systemic LTV (%)</label>
                                        <span className="text-xs font-bold text-accent-stressed">{formData.systemic_ltv_cap || 65}%</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="40"
                                        max="80"
                                        step="1"
                                        className="w-full accent-accent-stressed"
                                        value={formData.systemic_ltv_cap || 65}
                                        onChange={(e) => updateFormData({ systemic_ltv_cap: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <label className="text-xs font-semibold text-slate-500">Sector Buffer (%)</label>
                                        <span className="text-xs font-bold text-accent-stressed">{formData.sector_buffer || 10}%</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="25"
                                        step="1"
                                        className="w-full accent-accent-stressed"
                                        value={formData.sector_buffer || 10}
                                        onChange={(e) => updateFormData({ sector_buffer: e.target.value })}
                                    />
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/regulator/step-3')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Enforcement Tools
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen4;
