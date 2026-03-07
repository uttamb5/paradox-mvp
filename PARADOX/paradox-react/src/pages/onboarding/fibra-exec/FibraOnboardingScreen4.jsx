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

const Screen4 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/fibra-exec/step-5');
        }
    };

    const validate = () => {
        return (
            formData.capital_raise_frequency &&
            formData.typical_raise_size &&
            formData.target_yield_baseline &&
            formData.stress_scenarios?.length > 0 &&
            formData.deployment_timeline
        );
    };

    const toggleScenario = (scenario) => {
        const current = formData.stress_scenarios || [];
        const next = current.includes(scenario)
            ? current.filter(s => s !== scenario)
            : [...current, scenario];
        updateFormData({ stress_scenarios: next });
    };

    return (
        <OnboardingLayout currentStep={4} totalSteps={8} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Capital Planning & Fundraising</h2>
                <p className="text-slate-400 text-sm mb-4">Configure your capital raise module with issuance recommendations and stress scenarios.</p>

                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column */}
                        <div className="space-y-4">
                            <section>
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Raise Frequency</h3>
                                <div className="grid grid-cols-1 gap-2">
                                    {['Monthly', 'Quarterly', 'Bi-annually', 'Annually', 'Opportunistic'].map(freq => (
                                        <button
                                            key={freq}
                                            onClick={() => updateFormData({ capital_raise_frequency: freq })}
                                            className={`flex items-center justify-between p-3 rounded-lg border transition-all ${formData.capital_raise_frequency === freq ? 'bg-accent-baseline/10 border-accent-baseline text-white' : 'bg-white/5 border-border-dark text-slate-400 hover:border-slate-500'
                                                }`}
                                        >
                                            <span className="text-sm font-medium">{freq}</span>
                                            {formData.capital_raise_frequency === freq && <span className="material-symbols-outlined text-accent-baseline">check_circle</span>}
                                        </button>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Baseline Target Yield</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <label className="text-xs font-semibold text-slate-500">Hurdle Rate (%)</label>
                                        <span className="text-xs font-bold text-accent-baseline">{formData.target_yield_baseline || 9.5}%</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="6.0"
                                        max="14.0"
                                        step="0.1"
                                        className="w-full accent-accent-baseline"
                                        value={formData.target_yield_baseline || 9.5}
                                        onChange={(e) => updateFormData({ target_yield_baseline: e.target.value })}
                                    />
                                    <p className="text-[9px] text-slate-500 italic">Minimum yield required to recommend issuance.</p>
                                </div>
                            </section>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-4">
                            <section>
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Typical Raise Size</h3>
                                <div className="grid grid-cols-1 gap-2">
                                    {['<$50M USD', '$50M-$250M', '$250M-$500M', '>$500M USD'].map(size => (
                                        <button
                                            key={size}
                                            onClick={() => updateFormData({ typical_raise_size: size })}
                                            className={`flex items-center justify-between p-3 rounded-lg border transition-all ${formData.typical_raise_size === size ? 'bg-accent-baseline/10 border-accent-baseline text-white' : 'bg-white/5 border-border-dark text-slate-400 hover:border-slate-500'
                                                }`}
                                        >
                                            <span className="text-sm font-medium">{size}</span>
                                            {formData.typical_raise_size === size && <span className="material-symbols-outlined text-accent-baseline">check_circle</span>}
                                        </button>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Stress Scenarios (Select Priority)</h3>
                                <div className="space-y-2">
                                    {[
                                        'Interest rate shock (+200bp)',
                                        'Occupancy shock (-5%)',
                                        'Market value decline (-15%)',
                                        'Combined adverse scenario'
                                    ].map(scenario => (
                                        <label key={scenario} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                            <input
                                                type="checkbox"
                                                className="size-4 rounded border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50"
                                                checked={formData.stress_scenarios?.includes(scenario) || false}
                                                onChange={() => toggleScenario(scenario)}
                                            />
                                            <span className="text-sm text-slate-300">{scenario}</span>
                                        </label>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>

                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Deployment Timeline</h3>
                        <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-border-dark">
                            {['3 Months', '6 Months', '12 Months', '18+ Months'].map(timeline => (
                                <button
                                    key={timeline}
                                    onClick={() => updateFormData({ deployment_timeline: timeline })}
                                    className={`flex flex-col items-center gap-2 group transition-all`}
                                >
                                    <div className={`size-4 rounded-full border-2 flex items-center justify-center ${formData.deployment_timeline === timeline ? 'border-accent-baseline bg-accent-baseline shadow-[0_0_10px_rgba(59,130,246,0.6)]' : 'border-slate-600 group-hover:border-slate-400'
                                        }`}>
                                        {formData.deployment_timeline === timeline && <div className="size-1.5 bg-white rounded-full" />}
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-tight ${formData.deployment_timeline === timeline ? 'text-accent-baseline' : 'text-slate-500'
                                        }`}>{timeline}</span>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/fibra-exec/step-3')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <div className="flex gap-3">
                        <button
                            className="px-6 py-3 rounded-lg text-slate-400 hover:text-white font-bold transition-all"
                            onClick={() => navigate('/onboarding/fibra-exec/step-6')}
                        >
                            Skip
                        </button>
                        <button
                            className="btn-primary flex items-center gap-2"
                            onClick={handleNext}
                            disabled={!validate()}
                        >
                            Next: Risk & Compliance
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen4;
