import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Gavel, Search, FileWarning, AlertOctagon } from 'lucide-react';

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

const Screen5 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/regulator/step-6');
        }
    };

    const validate = () => {
        return (
            formData.investigation_triggers?.length > 0 &&
            formData.enforcement_actions?.length > 0 &&
            formData.notice_workflow
        );
    };

    const toggleTrigger = (id) => {
        const current = formData.investigation_triggers || [];
        const next = current.includes(id) ? current.filter(i => i !== id) : [...current, id];
        updateFormData({ investigation_triggers: next });
    };

    const toggleAction = (id) => {
        const current = formData.enforcement_actions || [];
        const next = current.includes(id) ? current.filter(i => i !== id) : [...current, id];
        updateFormData({ enforcement_actions: next });
    };

    return (
        <OnboardingLayout currentStep={5} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">Investigation & Enforcement Tools</h2>
                <p className="text-slate-400 text-sm mb-8">Configure your investigation triggers and enforcement workflow for regulatory non-compliance.</p>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Investigation Triggers</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'LTV_BREACH', label: 'Chronic LTV Breach (>30 days)' },
                                    { id: 'CONCENTRATION', label: 'Systemic Concentration Flag' },
                                    { id: 'DISCLOSURE_GAP', label: 'Material Disclosure Omission' },
                                    { id: 'STRESS_FAIL', label: 'Simulated Solvency Failure' }
                                ].map(opt => (
                                    <label key={opt.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                        <input
                                            type="checkbox"
                                            className="size-4 rounded border-border-dark bg-transparent text-accent-stressed"
                                            checked={formData.investigation_triggers?.includes(opt.id) || false}
                                            onChange={() => toggleTrigger(opt.id)}
                                        />
                                        <span className="text-sm text-slate-300">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Enforcement Catalog</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'NOTICE', label: 'Automated Notice of Concern', icon: FileWarning },
                                    { id: 'INTERVENTION', label: 'Supervisory Intervention', icon: Gavel },
                                    { id: 'RESTRICTION', label: 'Capital Raise Restriction', icon: AlertOctagon },
                                    { id: 'FINES', label: 'Administrative Fine Issuance', icon: Search }
                                ].map(opt => (
                                    <label key={opt.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                        <input
                                            type="checkbox"
                                            className="size-4 rounded border-border-dark bg-transparent text-accent-stressed"
                                            checked={formData.enforcement_actions?.includes(opt.id) || false}
                                            onChange={() => toggleAction(opt.id)}
                                        />
                                        <opt.icon className="size-4 text-slate-500" />
                                        <span className="text-sm text-slate-300">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </section>
                    </div>

                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Notice Approval Workflow</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {[
                                { id: 'AUTO', label: 'Fully Automated', desc: 'No internal review' },
                                { id: 'SINGLE', label: 'Single Reviewer', desc: 'Case officer approval' },
                                { id: 'BOARD', label: 'Committee Review', desc: 'Regulatory board vote' }
                            ].map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => updateFormData({ notice_workflow: opt.id })}
                                    className={`p-4 rounded-xl border text-left transition-all ${formData.notice_workflow === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                        }`}
                                >
                                    <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                    <p className="text-[10px] text-slate-500 font-medium leading-tight mt-1">{opt.desc}</p>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/regulator/step-4')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Reporting Preferences
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen5;
