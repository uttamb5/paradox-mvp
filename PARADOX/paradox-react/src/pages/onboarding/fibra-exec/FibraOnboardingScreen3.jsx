import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Shield, ShieldAlert, ShieldCheck, CheckCircle2 } from 'lucide-react';

const FIBRA_EXEC_STEPS = [
    'Role & Context',
    'Essential KPIs',
    'Governance Quick-Config',
    'Completion'
];

const Screen3 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (isValid) {
            navigate('/onboarding/fibra-exec/step-4');
        }
    };

    const isValid = formData.capital_raise_frequency && formData.typical_raise_size && formData.risk_appetite;

    // Default Risk Appetite to Moderate if missing
    React.useEffect(() => {
        if (!formData.risk_appetite) {
            updateFormData({ risk_appetite: 'MODERATE' });
        }
    }, []);

    const frequencyOptions = [
        { id: 'QUARTERLY', label: 'Quarterly', desc: 'Standard cadence' },
        { id: 'BIANNUALLY', label: 'Bi-annually', desc: 'Twice a year' },
        { id: 'ANNUALLY', label: 'Annually', desc: 'Once a year' },
        { id: 'OPPORTUNISTIC', label: 'Opportunistic', desc: 'Market-dependent' }
    ];

    const sizeOptions = [
        { id: '<50M', label: '< $50M USD' },
        { id: '50M_100M', label: '$50M - $100M USD' },
        { id: '100M_250M', label: '$100M - $250M USD' },
        { id: '250M_500M', label: '$250M - $500M USD' },
        { id: '>500M', label: '> $500M USD' }
    ];

    const riskProfiles = [
        {
            id: 'CONSERVATIVE',
            label: 'Conservative',
            icon: ShieldCheck,
            color: 'text-emerald-400',
            bg: 'bg-emerald-400/10',
            border: 'border-emerald-400',
            points: ['Lower leverage targets (max 50%)', 'Tighter concentration limits', 'Yellow alerts at 80% of regulatory caps']
        },
        {
            id: 'MODERATE',
            label: 'Moderate (Default)',
            icon: Shield,
            color: 'text-accent-baseline',
            bg: 'bg-accent-baseline/10',
            border: 'border-accent-baseline',
            points: ['Balanced strategic approach', 'Industry-standard thresholds (60% leverage)', 'Yellow alerts at 90% of regulatory caps']
        },
        {
            id: 'AGGRESSIVE',
            label: 'Aggressive',
            icon: ShieldAlert,
            color: 'text-amber-400',
            bg: 'bg-amber-400/10',
            border: 'border-amber-400',
            points: ['Higher leverage tolerance (max 65%)', 'Growth-focused strategy', 'Yellow alerts at 95% of regulatory caps']
        }
    ];

    return (
        <OnboardingLayout currentStep={3} totalSteps={4} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Governance Quick-Config</h2>
                <p className="text-slate-400 text-sm mb-6">Configure essential capital planning context and risk tolerance to tailor your alert and recommendation engines.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left Column: Capital Raise Context & Compliance */}
                    <div className="space-y-6">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Capital Planning Context</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-500 mb-2 block">Typical Capital Raise Frequency *</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {frequencyOptions.map(opt => (
                                            <label key={opt.id} className={`p-2 rounded-lg border transition-all cursor-pointer ${formData.capital_raise_frequency === opt.id ? 'bg-accent-baseline/20 border-accent-baseline' : 'bg-white/5 border-border-dark hover:bg-white/10'}`}>
                                                <div className="flex items-center gap-2">
                                                    <input type="radio" name="raise_frequency" className="size-3 border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline" checked={formData.capital_raise_frequency === opt.id} onChange={() => updateFormData({ capital_raise_frequency: opt.id })} />
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-200">{opt.label}</p>
                                                        <p className="text-[9px] text-slate-400 uppercase">{opt.desc}</p>
                                                    </div>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-slate-500 mb-2 block">Typical Raise Size *</label>
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                                        {sizeOptions.map(opt => (
                                            <button
                                                key={opt.id}
                                                onClick={() => updateFormData({ typical_raise_size: opt.id })}
                                                className={`py-2 px-1 text-[11px] font-bold rounded-lg border transition-all ${formData.typical_raise_size === opt.id ? 'bg-accent-baseline border-accent-baseline text-white' : 'bg-white/5 border-border-dark text-slate-400 hover:border-slate-500'}`}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="pt-2">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Compliance Standards (Auto-Enabled)</h3>
                            <div className="bg-background-dark/50 border border-border-dark rounded-lg p-4 space-y-3">
                                {[
                                    'CNBV solvency requirements (leverage & distributions)',
                                    'BMV listing requirements (float & disclosure)',
                                    'ISR distribution requirements (95% minimum)'
                                ].map((req, i) => (
                                    <div key={i} className="flex items-start gap-2">
                                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                                        <p className="text-xs text-slate-300 leading-tight">{req}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Risk Appetite Profile */}
                    <div className="space-y-6">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Risk Tolerance Framework *</h3>
                            <div className="space-y-3">
                                {riskProfiles.map(profile => {
                                    const isSelected = formData.risk_appetite === profile.id;
                                    const Icon = profile.icon;
                                    return (
                                        <div
                                            key={profile.id}
                                            onClick={() => updateFormData({ risk_appetite: profile.id })}
                                            className={`p-4 rounded-xl border transition-all cursor-pointer ${isSelected ? `${profile.bg} ${profile.border}` : 'bg-white/5 border-border-dark hover:bg-white/10'}`}
                                        >
                                            <div className="flex items-center gap-3 mb-3">
                                                <input type="radio" checked={isSelected} readOnly className={`size-4 border-border-dark bg-transparent text-${isSelected ? profile.color.replace('text-', '') : 'accent-baseline'} focus:ring-accent-baseline`} />
                                                <Icon size={20} className={isSelected ? profile.color : 'text-slate-500'} />
                                                <h4 className={`font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>{profile.label}</h4>
                                            </div>
                                            <ul className="space-y-1.5 ml-8">
                                                {profile.points.map((pt, i) => (
                                                    <li key={i} className="text-xs text-slate-400 flex items-start gap-2 before:content-['•'] before:text-slate-600">
                                                        <span>{pt}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )
                                })}
                            </div>
                        </section>
                    </div>
                </div>

                <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-xs font-bold text-slate-300 mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">info</span>
                        Why We Ask This
                    </h4>
                    <p className="text-xs text-slate-400">This configures our AI's Capital Raise recommendations (frequency and sizing) and assigns appropriate stress test scenarios based on the shock magnitudes tolerated directly by your selected risk appetite.</p>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark items-center">
                    <button className="btn-secondary flex items-center gap-2" onClick={() => navigate('/onboarding/fibra-exec/step-2')}>
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <div className="flex items-center gap-6">
                        <button className="text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest" onClick={() => navigate('/onboarding/fibra-exec/step-4')}>
                            Skip this step
                        </button>
                        <button className="btn-primary flex items-center gap-2" onClick={handleNext} disabled={!isValid}>
                            Next: Completion
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen3;
