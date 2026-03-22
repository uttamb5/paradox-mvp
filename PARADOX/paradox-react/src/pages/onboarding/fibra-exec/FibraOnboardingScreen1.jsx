import React, { useState } from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';

const FIBRA_EXEC_STEPS = [
    'Role & Context',
    'Essential KPIs',
    'Governance Quick-Config',
    'Completion'
];

const Screen1 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    // Local state for conditionally rendered "Other" text inputs
    const [customRole, setCustomRole] = useState(formData.custom_role || '');
    const [customMarket, setCustomMarket] = useState(formData.custom_market || '');

    const handleNext = () => {
        if (validate()) {
            // Save custom fields if "Other" is selected
            if (formData.executive_role === 'Other') updateFormData({ custom_role: customRole });

            navigate('/onboarding/fibra-exec/step-2');
        }
    };

    const validate = () => {
        const hasPersonal = formData.full_name && formData.role_title && formData.executive_role;
        const hasFibra = formData.fibra_name && formData.fibra_aum_range;
        const hasMarket = formData.primary_markets?.length > 0;
        const hasResponsibilities = formData.decision_responsibilities?.length > 0;
        const hasAlerts = formData.alert_urgency;

        return hasPersonal && hasFibra && hasMarket && hasResponsibilities && hasAlerts;
    };

    const toggleArrayItem = (key, item) => {
        const current = formData[key] || [];
        const next = current.includes(item)
            ? current.filter(r => r !== item)
            : [...current, item];
        updateFormData({ [key]: next });
    };

    const primaryMarketsOptions = ['Mexico City', 'Guadalajara', 'Monterrey', 'Bajío', 'Other'];
    const responsibilityOptions = [
        'Capital raises and financing decisions',
        'Portfolio acquisitions and dispositions',
        'Strategic planning and goal-setting',
        'Risk management and compliance',
        'Board communications and reporting'
    ];
    const approverOptions = ['You (Executive)', 'CEO', 'Board of Directors', 'Investment Committee', 'Technical Committee'];
    const alertOptions = [
        { id: 'IMMEDIATE', label: 'Immediate', desc: 'Email + SMS + In-app' },
        { id: 'DAILY_DIGEST', label: 'Daily digest', desc: 'One email per day (Default)' },
        { id: 'WEEKLY_SUMMARY', label: 'Weekly summary', desc: 'Friday email roundup' }
    ];

    return (
        <OnboardingLayout currentStep={1} totalSteps={4} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Role, Organization & Decision Authority</h2>
                <p className="text-slate-400 text-sm mb-6">Establish your role, FIBRA context, and governance to calibrate your dashboard defaults.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left Column: Personal & FIBRA */}
                    <div className="space-y-6">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Personal & Role Info</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-500">Full Name *</label>
                                    <input type="text" className="onboarding-input mt-1" placeholder="e.g. Marcus Chen" value={formData.full_name || ''} onChange={(e) => updateFormData({ full_name: e.target.value })} />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-500">Professional Title *</label>
                                    <input type="text" className="onboarding-input mt-1" placeholder="e.g. Chief Financial Officer" value={formData.role_title || ''} onChange={(e) => updateFormData({ role_title: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 group relative flex items-center w-fit">
                                        Executive Role *
                                        <span className="material-symbols-outlined text-[14px] ml-1 text-slate-400 cursor-help">help</span>
                                        <div className="absolute bottom-full left-0 mb-2 w-64 p-2 bg-slate-800 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 font-normal normal-case">This determines which modules appear prominently on your dashboard</div>
                                    </label>
                                    <select className="onboarding-input" value={formData.executive_role || ''} onChange={(e) => updateFormData({ executive_role: e.target.value })}>
                                        <option value="">Select a role...</option>
                                        <option value="CEO">CEO</option>
                                        <option value="CFO">CFO</option>
                                        <option value="Portfolio Manager">Portfolio Manager</option>
                                        <option value="Technical Committee Member">Technical Committee Member</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {formData.executive_role === 'Other' && (
                                        <input type="text" className="onboarding-input text-sm mt-2" placeholder="Please specify your role" value={customRole} onChange={(e) => setCustomRole(e.target.value)} />
                                    )}
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">FIBRA Context</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-500">FIBRA Name *</label>
                                    <input type="text" className="onboarding-input mt-1" placeholder="e.g. FIBRA MX" value={formData.fibra_name || ''} onChange={(e) => updateFormData({ fibra_name: e.target.value })} />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-500">Total AUM Range *</label>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-1">
                                        {['<$500M', '$500M-$1B', '$1B-$5B', '>$5B'].map(range => (
                                            <button key={range} onClick={() => updateFormData({ fibra_aum_range: range })} className={`py-2 px-1 text-[11px] font-bold rounded-lg border transition-all ${formData.fibra_aum_range === range ? 'bg-accent-baseline border-accent-baseline text-white' : 'bg-white/5 border-border-dark text-slate-400 hover:border-slate-500'}`}>{range}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-500">Primary Markets * (Select all that apply)</label>
                                    <div className="grid grid-cols-2 gap-2 mt-1">
                                        {primaryMarketsOptions.map(market => (
                                            <label key={market} className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                                <input type="checkbox" className="size-4 rounded border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50" checked={formData.primary_markets?.includes(market) || false} onChange={() => toggleArrayItem('primary_markets', market)} />
                                                <span className="text-xs text-slate-300">{market}</span>
                                            </label>
                                        ))}
                                    </div>
                                    {formData.primary_markets?.includes('Other') && (
                                        <input type="text" className="onboarding-input text-sm mt-2" placeholder="Please specify other markets" value={customMarket} onChange={(e) => {
                                            setCustomMarket(e.target.value);
                                            updateFormData({ custom_market: e.target.value });
                                        }} />
                                    )}
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Governance & Decisions */}
                    <div className="space-y-6">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Decision Responsibilities *</h3>
                            <div className="space-y-2">
                                {responsibilityOptions.map(resp => (
                                    <label key={resp} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                        <input type="checkbox" className="size-4 rounded border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50" checked={formData.decision_responsibilities?.includes(resp) || false} onChange={() => toggleArrayItem('decision_responsibilities', resp)} />
                                        <span className="text-sm text-slate-300 leading-tight">{resp}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Typical Approvers</h3>
                            <p className="text-xs text-slate-400 mb-2">Who typically approves major decisions?</p>
                            <div className="grid grid-cols-2 gap-2">
                                {approverOptions.map(app => (
                                    <label key={app} className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                        <input type="checkbox" className="size-4 rounded border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50" checked={formData.typical_approvers?.includes(app) || false} onChange={() => toggleArrayItem('typical_approvers', app)} />
                                        <span className="text-xs text-slate-300">{app}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Alert Preferences *</h3>
                            <div className="space-y-2">
                                {alertOptions.map(opt => (
                                    <label key={opt.id} className={`block p-3 rounded-lg border transition-all cursor-pointer ${formData.alert_urgency === opt.id ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark'}`}>
                                        <div className="flex items-center gap-3">
                                            <input type="radio" name="alert_urgency" className="size-4 border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline/50" checked={formData.alert_urgency === opt.id} onChange={() => updateFormData({ alert_urgency: opt.id })} />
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

                <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-xs font-bold text-slate-300 mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">info</span>
                        Why We Ask This
                    </h4>
                    <p className="text-xs text-slate-400">Your role and FIBRA size determine which dashboard modules appear first, default KPI thresholds, alert delivery preferences, and report templates.</p>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark">
                    <button className="btn-secondary flex items-center gap-2 opacity-50 cursor-not-allowed" disabled>
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button className="btn-primary flex items-center gap-2" onClick={handleNext} disabled={!validate()}>
                        Next: Essential KPIs
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen1;
