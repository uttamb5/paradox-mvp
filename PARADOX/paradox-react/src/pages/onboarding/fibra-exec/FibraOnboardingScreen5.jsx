import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';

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

const Screen5 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/fibra-exec/step-6');
        }
    };

    const validate = () => {
        return (
            formData.risk_appetite &&
            formData.regulatory_frameworks?.length > 0 &&
            formData.minimum_distribution_pct &&
            formData.distribution_frequency
        );
    };

    const toggleFramework = (framework) => {
        const current = formData.regulatory_frameworks || [];
        const next = current.includes(framework)
            ? current.filter(f => f !== framework)
            : [...current, framework];
        updateFormData({ regulatory_frameworks: next });
    };

    return (
        <OnboardingLayout currentStep={5} totalSteps={8} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Risk Tolerance & Compliance</h2>
                <p className="text-slate-400 text-sm mb-4">Configure your risk appetite and regulatory framework to enable automated monitoring.</p>

                <div className="space-y-6">
                    {/* Risk Appetite Profile */}
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Risk Appetite Profile</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {[
                                { id: 'CONSERVATIVE', label: 'Conservative', desc: 'Lower leverage, tighter concentration' },
                                { id: 'MODERATE', label: 'Moderate', desc: 'Balanced industry-standard approach' },
                                { id: 'AGGRESSIVE', label: 'Aggressive', desc: 'Growth-focused, higher risk tolerance' }
                            ].map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => updateFormData({ risk_appetite: opt.id })}
                                    className={`flex flex-col gap-2 p-4 rounded-xl border text-left transition-all ${formData.risk_appetite === opt.id ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                        }`}
                                >
                                    <p className={`text-sm font-bold ${formData.risk_appetite === opt.id ? 'text-accent-baseline' : 'text-slate-200'}`}>{opt.label}</p>
                                    <p className="text-[10px] text-slate-500 font-medium leading-normal">{opt.desc}</p>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Stress Test Sensitivity */}
                    <section className="bg-white/3 border border-border-dark rounded-xl p-5">
                        <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-6">Stress Test Sensitivity</h3>
                        <div className="space-y-6">
                            {[
                                { label: 'Interest Rate Shock', unit: 'bp', range: [100, 300], default: 200, key: 'ir_shock' },
                                { label: 'Occupancy Decline', unit: '%', range: [3, 10], default: 5, key: 'occ_decline' },
                                { label: 'Market Value Decline', unit: '%', range: [10, 20], default: 15, key: 'mv_decline' }
                            ].map(shock => (
                                <div key={shock.key} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold uppercase overflow-hidden">
                                        <span className="text-slate-500">{shock.label}</span>
                                        <span className="text-accent-baseline">+{shock.default} {shock.unit}</span>
                                    </div>
                                    <input type="range" className="w-full accent-accent-baseline" />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Regulatory & Distribution */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Frameworks</h3>
                            <div className="space-y-2">
                                {[
                                    'CNBV Solvency Requirements',
                                    'BMV Listing Requirements',
                                    'CONSAR Eligibility',
                                    'Internal Policies'
                                ].map(fw => (
                                    <label key={fw} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                        <input
                                            type="checkbox"
                                            className="size-4 rounded border-border-dark bg-transparent text-accent-baseline"
                                            checked={formData.regulatory_frameworks?.includes(fw) || false}
                                            onChange={() => toggleFramework(fw)}
                                        />
                                        <span className="text-sm text-slate-300">{fw}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Distribution Policy</h3>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Min distribution %</label>
                                <input
                                    type="number"
                                    className="onboarding-input"
                                    value={formData.minimum_distribution_pct || 95}
                                    onChange={(e) => updateFormData({ minimum_distribution_pct: e.target.value })}
                                />
                                <p className="text-[9px] text-slate-500 italic">ISR law requires &ge;95%.</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Frequency</label>
                                <select
                                    className="onboarding-input"
                                    value={formData.distribution_frequency || ''}
                                    onChange={(e) => updateFormData({ distribution_frequency: e.target.value })}
                                >
                                    <option value="">Select...</option>
                                    <option value="MONTHLY">Monthly</option>
                                    <option value="QUARTERLY">Quarterly</option>
                                    <option value="SEMI_ANNUAL">Semi-annually</option>
                                </select>
                            </div>
                        </section>
                    </div>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/fibra-exec/step-4')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Communication
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen5;
