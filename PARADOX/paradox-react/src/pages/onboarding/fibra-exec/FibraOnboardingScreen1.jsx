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

const Screen1 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/fibra-exec/step-2');
        }
    };

    const validate = () => {
        return formData.full_name && formData.role_title && formData.executive_role && formData.fibra_name && formData.fibra_aum_range;
    };

    return (
        <OnboardingLayout
            currentStep={1}
            totalSteps={8}
            stepTitles={FIBRA_EXEC_STEPS}
        >
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Role & Organizational Context</h2>
                <p className="text-slate-400 text-sm mb-4">Establish your authority level and portfolio characteristics to calibrate your dashboard.</p>

                <div className="space-y-4">
                    {/* Personal Information */}
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-slate-500">Full Name *</label>
                                <input
                                    type="text"
                                    className="onboarding-input"
                                    placeholder="e.g. Marcus Chen"
                                    value={formData.full_name || ''}
                                    onChange={(e) => updateFormData({ full_name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-slate-500">Professional Title *</label>
                                <input
                                    type="text"
                                    className="onboarding-input"
                                    placeholder="e.g. Chief Financial Officer"
                                    value={formData.role_title || ''}
                                    onChange={(e) => updateFormData({ role_title: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="mt-4 space-y-2">
                            <label className="text-xs font-semibold text-slate-500">Executive Role *</label>
                            <select
                                className="onboarding-input"
                                value={formData.executive_role || ''}
                                onChange={(e) => updateFormData({ executive_role: e.target.value })}
                            >
                                <option value="">Select a role...</option>
                                <option value="CEO">CEO</option>
                                <option value="CFO">CFO</option>
                                <option value="Portfolio Manager">Portfolio Manager</option>
                                <option value="Committee Member">Technical Committee Member</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </section>

                    {/* FIBRA Organization Context */}
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">FIBRA Context</h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-slate-500">FIBRA Name *</label>
                                <input
                                    type="text"
                                    className="onboarding-input"
                                    placeholder="e.g. FIBRA MX — Alpha"
                                    value={formData.fibra_name || ''}
                                    onChange={(e) => updateFormData({ fibra_name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-slate-500">Total AUM Range *</label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                    {['<$500M', '$500M-$1B', '$1B-$5B', '>$5B'].map(range => (
                                        <button
                                            key={range}
                                            onClick={() => updateFormData({ fibra_aum_range: range })}
                                            className={`py-2 text-[10px] font-bold rounded-lg border transition-all ${formData.fibra_aum_range === range
                                                ? 'bg-accent-baseline border-accent-baseline text-white'
                                                : 'bg-white/5 border-border-dark text-slate-400 hover:border-slate-500'
                                                }`}
                                        >
                                            {range}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="flex justify-end mt-6 pt-6 border-t border-border-dark">
                    <button
                        className="btn-primary flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Governance
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen1;
