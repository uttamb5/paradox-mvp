import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Bell, Mail, Smartphone, Globe } from 'lucide-react';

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

const Screen6 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/regulator/step-7');
        }
    };

    const validate = () => {
        return (
            formData.reporting_cadence &&
            formData.notification_channels?.length > 0 &&
            formData.systemic_alert_threshold
        );
    };

    const toggleChannel = (id) => {
        const current = formData.notification_channels || [];
        const next = current.includes(id) ? current.filter(c => c !== id) : [...current, id];
        updateFormData({ notification_channels: next });
    };

    return (
        <OnboardingLayout currentStep={6} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">Reporting & Notification Preferences</h2>
                <p className="text-slate-400 text-sm mb-8">Configure your automated reporting schedules and high-priority notification channels for systemic risk alerts.</p>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Automated Reporting Cadence</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {[
                                { id: 'DAILY', label: 'Daily Market Brief', desc: 'Summary of all systemic flags' },
                                { id: 'WEEKLY', label: 'Weekly Oversight', desc: 'Deep-dive analytical report' },
                                { id: 'MONTHLY', label: 'Monthly Compliance', desc: 'Official regulatory record' }
                            ].map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => updateFormData({ reporting_cadence: opt.id })}
                                    className={`p-4 rounded-xl border text-left transition-all ${formData.reporting_cadence === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                        }`}
                                >
                                    <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                    <p className="text-[10px] text-slate-500 font-medium leading-tight mt-1">{opt.desc}</p>
                                </button>
                            ))}
                        </div>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Notification Channels</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'EMAIL', label: 'Secure Email (PGP)', icon: Mail },
                                    { id: 'SMS', label: 'SMS / Mobile Alert', icon: Smartphone },
                                    { id: 'WEBHOOK', label: 'External API Webhook', icon: Globe },
                                    { id: 'IN_APP', label: 'In-Platform Terminal', icon: Bell }
                                ].map(opt => (
                                    <label key={opt.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                        <input
                                            type="checkbox"
                                            className="size-4 rounded border-border-dark bg-transparent text-accent-stressed"
                                            checked={formData.notification_channels?.includes(opt.id) || false}
                                            onChange={() => toggleChannel(opt.id)}
                                        />
                                        <opt.icon className="size-4 text-slate-500" />
                                        <span className="text-sm text-slate-300">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Systemic Alert Sensitivity</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Macro Variance Flag (%)</label>
                                    <span className="text-xs font-bold text-accent-stressed">{formData.systemic_alert_threshold || 2.5}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0.5"
                                    max="10.0"
                                    step="0.5"
                                    className="w-full accent-accent-stressed"
                                    value={formData.systemic_alert_threshold || 2.5}
                                    onChange={(e) => updateFormData({ systemic_alert_threshold: e.target.value })}
                                />
                                <p className="text-[9px] text-slate-500 italic leading-tight">Minimum market-wide shift to trigger high-priority "Macro Call" notification.</p>
                            </div>
                        </section>
                    </div>
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/regulator/step-5')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Audit Logs
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen6;
