import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Key, Eye, FileSearch, ShieldCheck } from 'lucide-react';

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

const Screen3 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/regulator/step-4');
        }
    };

    const validate = () => {
        return (
            formData.data_access_level &&
            formData.audit_frequency &&
            formData.evidence_retention_period
        );
    };

    return (
        <OnboardingLayout currentStep={3} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">Data Access & Evidence Requirements</h2>
                <p className="text-slate-400 text-sm mb-8">Establish your data visibility tiers and specific evidence requirements for automated regulatory audits.</p>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Access Privacy Tier</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {[
                                { id: 'TIER_1', label: 'Tier 1: Aggregate Monitoring', desc: 'System-wide metrics only (no PII or deal-level detail)', icon: Eye },
                                { id: 'TIER_2', label: 'Tier 2: Oversight Access', desc: 'Anonymized deal-level data + aggregate concentration metrics', icon: FileSearch },
                                { id: 'TIER_3', label: 'Tier 3: Full Audit Access', desc: 'Raw data, identity-linked assets, and internal governance logs', icon: ShieldCheck }
                            ].map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => updateFormData({ data_access_level: opt.id })}
                                    className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all ${formData.data_access_level === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                        }`}
                                >
                                    <div className={`p-2 rounded-lg ${formData.data_access_level === opt.id ? 'bg-accent-stressed text-white' : 'bg-white/5 text-slate-500'}`}>
                                        <opt.icon className="size-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                        <p className="text-[10px] text-slate-500 font-medium leading-tight mt-1">{opt.desc}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Audit Cadence</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'CONTINUOUS', label: 'Continuous / Real-time', desc: 'Direct API streaming' },
                                    { id: 'MONTHLY', label: 'Monthly Snapshot', desc: 'Scheduled report pack' },
                                    { id: 'QUARTERLY', label: 'Quarterly Audit', desc: 'Standard regulatory cycle' }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.audit_frequency === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark'
                                        }`}>
                                        <input
                                            type="radio"
                                            className="size-4 border-border-dark bg-transparent text-accent-stressed"
                                            checked={formData.audit_frequency === opt.id}
                                            onChange={() => updateFormData({ audit_frequency: opt.id })}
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
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Evidence Retention</h3>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Retention Period (Years)</label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="number"
                                        className="onboarding-input flex-1"
                                        value={formData.evidence_retention_period || 5}
                                        onChange={(e) => updateFormData({ evidence_retention_period: e.target.value })}
                                    />
                                    <span className="text-xs text-slate-500 font-bold">Years</span>
                                </div>
                                <p className="text-[9px] text-slate-500 italic">Industry standard is 5-7 years for regulatory logs.</p>
                            </div>

                            <div className="p-4 rounded-xl bg-white/3 border border-border-dark">
                                <p className="text-[9px] uppercase font-black tracking-widest text-slate-500 mb-2">Security Note</p>
                                <p className="text-[10px] text-slate-400 leading-normal">
                                    Data accessed under <span className="text-white">Tier 3</span> requires hardware security key (HSK) verification for each session.
                                </p>
                            </div>
                        </section>
                    </div>
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/regulator/step-2')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Risk Monitoring
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen3;
