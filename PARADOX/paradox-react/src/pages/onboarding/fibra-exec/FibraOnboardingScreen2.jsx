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

const Screen2 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/fibra-exec/step-3');
        }
    };

    const validate = () => {
        return (
            formData.decision_responsibilities?.length > 0 &&
            formData.board_meeting_frequency &&
            formData.approval_timeline &&
            formData.alert_urgency
        );
    };

    const toggleResponsibility = (resp) => {
        const current = formData.decision_responsibilities || [];
        const next = current.includes(resp)
            ? current.filter(r => r !== resp)
            : [...current, resp];
        updateFormData({ decision_responsibilities: next });
    };

    return (
        <OnboardingLayout currentStep={2} totalSteps={8} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Decision Authority & Governance</h2>
                <p className="text-slate-400 text-sm mb-4">Map your decision-making scope and alert preferences to configure routing logic.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-4">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Primary Responsibilities</h3>
                            <div className="space-y-2">
                                {[
                                    'Capital raises and financing decisions',
                                    'Portfolio acquisitions and dispositions',
                                    'Strategic planning and goal-setting',
                                    'Investor relations and communications',
                                    'Risk management and compliance',
                                    'Board communications and reporting'
                                ].map(resp => (
                                    <label key={resp} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                        <input
                                            type="checkbox"
                                            className="size-4 rounded border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50"
                                            checked={formData.decision_responsibilities?.includes(resp) || false}
                                            onChange={() => toggleResponsibility(resp)}
                                        />
                                        <span className="text-sm text-slate-300">{resp}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Meeting Frequency</h3>
                            <select
                                className="onboarding-input"
                                value={formData.board_meeting_frequency || ''}
                                onChange={(e) => updateFormData({ board_meeting_frequency: e.target.value })}
                            >
                                <option value="">Select frequency...</option>
                                <option value="MONTHLY">Monthly</option>
                                <option value="QUARTERLY">Quarterly</option>
                                <option value="AD_HOC">Ad-hoc (no regular schedule)</option>
                            </select>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-4">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Approval Timeline</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'SAME_DAY', label: 'Same-day (fast-paced)' },
                                    { id: '1-3_DAYS', label: '1-3 business days' },
                                    { id: '1-2_WEEKS', label: '1-2 weeks (committee)' },
                                    { id: '2_WEEKS+', label: '2+ weeks (extensive)' }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.approval_timeline === opt.id ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark'
                                        }`}>
                                        <input
                                            type="radio"
                                            name="approval_timeline"
                                            className="size-4 border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50"
                                            checked={formData.approval_timeline === opt.id}
                                            onChange={() => updateFormData({ approval_timeline: opt.id })}
                                        />
                                        <span className="text-sm text-slate-300">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Alert Urgency</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'IMMEDIATE', label: 'Immediate (All channels)', desc: 'Email + SMS + In-app' },
                                    { id: 'DAILY', label: 'Daily Digest', desc: 'One email per day at 8 AM' },
                                    { id: 'WEEKLY', label: 'Weekly Summary', desc: 'Friday email roundup' }
                                ].map(opt => (
                                    <label key={opt.id} className={`block p-3 rounded-lg border transition-all cursor-pointer ${formData.alert_urgency === opt.id ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark'
                                        }`}>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="radio"
                                                name="alert_urgency"
                                                className="size-4 border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50"
                                                checked={formData.alert_urgency === opt.id}
                                                onChange={() => updateFormData({ alert_urgency: opt.id })}
                                            />
                                            <div>
                                                <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                                <p className="text-[10px] text-slate-500 uppercase tracking-tight font-bold">{opt.desc}</p>
                                            </div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/fibra-exec/step-1')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Health Monitoring
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen2;
