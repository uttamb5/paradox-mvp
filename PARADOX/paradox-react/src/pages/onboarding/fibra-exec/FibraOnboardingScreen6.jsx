import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Mail, Plus, Trash2 } from 'lucide-react';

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

const Screen6 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/fibra-exec/step-7');
        }
    };

    const validate = () => {
        return (
            formData.report_recipients?.length > 0 &&
            formData.default_export_template &&
            formData.preferred_language
        );
    };

    const addRecipientGroup = () => {
        const current = formData.report_recipients || [{ type: '', emails: '' }];
        updateFormData({ report_recipients: [...current, { type: '', emails: '' }] });
    };

    const updateRecipient = (index, field, value) => {
        const recipients = formData.report_recipients || [{ type: '', emails: '' }];
        const nextRecipients = recipients.map((r, i) =>
            i === index ? { ...r, [field]: value } : r
        );
        updateFormData({ report_recipients: nextRecipients });
    };

    const removeRecipient = (index) => {
        const current = (formData.report_recipients || []).filter((_, i) => i !== index);
        updateFormData({ report_recipients: current });
    };

    return (
        <OnboardingLayout currentStep={6} totalSteps={8} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Reporting & Communication</h2>
                <p className="text-slate-400 text-sm mb-4">Configure your stakeholder reporting recipients and automated distribution preferences.</p>

                <div className="space-y-6">
                    {/* Report Recipients */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline">Primary Report Recipients</h3>
                            <button
                                onClick={addRecipientGroup}
                                className="flex items-center gap-1 text-[10px] font-bold text-accent-baseline hover:text-blue-400 transition-colors"
                            >
                                <Plus className="size-3" /> ADD GROUP
                            </button>
                        </div>
                        <div className="space-y-3">
                            {(formData.report_recipients || [{ type: '', emails: '' }]).map((group, i) => (
                                <div key={i} className="flex gap-3 items-start animate-in fade-in slide-in-from-top-2">
                                    <select
                                        className="onboarding-input w-48"
                                        value={group.type}
                                        onChange={(e) => updateRecipient(i, 'type', e.target.value)}
                                    >
                                        <option value="">Recipient Type...</option>
                                        <option value="BOARD">Board of Directors</option>
                                        <option value="INVESTMENT">Investment Committee</option>
                                        <option value="TECHNICAL">Technical Committee</option>
                                        <option value="FINANCE">CFO / Finance Team</option>
                                    </select>
                                    <div className="relative flex-1">
                                        <Mail className="absolute left-3 top-3.5 size-4 text-slate-500" />
                                        <input
                                            type="text"
                                            className="onboarding-input pl-10"
                                            placeholder="e.g. user@example.com, boss@company.com"
                                            value={group.emails}
                                            onChange={(e) => updateRecipient(i, 'emails', e.target.value)}
                                        />
                                    </div>
                                    {i > 0 && (
                                        <button
                                            onClick={() => removeRecipient(i)}
                                            className="p-3 text-slate-500 hover:text-rose-500 transition-colors"
                                        >
                                            <Trash2 className="size-5" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Export & Language */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Default Template</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'FULL', label: 'Full Decision Pack', desc: 'Detailed memo + scenarios' },
                                    { id: 'EXEC', label: 'Executive Summary', desc: '1-page high-level brief' },
                                    { id: 'KPI', label: 'KPI Dashboard', desc: 'Visual metrics focus' }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.default_export_template === opt.id ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark'
                                        }`}>
                                        <input
                                            type="radio"
                                            className="size-4 border-border-dark bg-transparent text-accent-baseline"
                                            checked={formData.default_export_template === opt.id}
                                            onChange={() => updateFormData({ default_export_template: opt.id })}
                                        />
                                        <div>
                                            <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                            <p className="text-[10px] text-slate-500 uppercase font-bold">{opt.desc}</p>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Language Preferences</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'es', label: 'Spanish (Default)', desc: 'es-MX localized system' },
                                    { id: 'en', label: 'English', desc: 'en-US international version' },
                                    { id: 'bilingual', label: 'Bilingual', desc: 'Shared reports in both' }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.preferred_language === opt.id ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark'
                                        }`}>
                                        <input
                                            type="radio"
                                            className="size-4 border-border-dark bg-transparent text-accent-baseline"
                                            checked={formData.preferred_language === opt.id}
                                            onChange={() => updateFormData({ preferred_language: opt.id })}
                                        />
                                        <div>
                                            <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                            <p className="text-[10px] text-slate-500 uppercase font-bold">{opt.desc}</p>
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
                        onClick={() => navigate('/onboarding/fibra-exec/step-5')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Data & Teams
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen6;
