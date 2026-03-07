import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Key, ShieldCheck, History, Fingerprint } from 'lucide-react';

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

const Screen7 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/regulator/step-8');
        }
    };

    const validate = () => {
        return (
            formData.auth_protocol &&
            formData.audit_log_verbosity &&
            formData.hsk_enabled !== undefined
        );
    };

    return (
        <OnboardingLayout currentStep={7} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">Secure Access & Audit Logs</h2>
                <p className="text-slate-400 text-sm mb-8">Configure your dedicated security protocols and immutable audit log verbosity for regulatory oversight.</p>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Authentication Protocol</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {[
                                { id: 'MFA_STANDARD', label: 'Standard MFA', desc: 'Email + Authenticator App' },
                                { id: 'HSK_VERIFIED', label: 'HSK Verified (Recommended)', desc: 'Hardware Security Key (FIDO2)' }
                            ].map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => updateFormData({ auth_protocol: opt.id, hsk_enabled: opt.id === 'HSK_VERIFIED' })}
                                    className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all ${formData.auth_protocol === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                        }`}
                                >
                                    <div className={`p-2 rounded-lg ${formData.auth_protocol === opt.id ? 'bg-accent-stressed text-white' : 'bg-white/5 text-slate-500'}`}>
                                        {opt.id === 'HSK_VERIFIED' ? <Fingerprint className="size-5" /> : <ShieldCheck className="size-5" />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                        <p className="text-[10px] text-slate-500 font-medium leading-tight mt-1">{opt.desc}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Audit Log Verbosity</h3>
                        <div className="space-y-3">
                            {[
                                { id: 'STANDARD', label: 'Standard Logging', desc: 'Logs user logins, data exports, and alert views' },
                                { id: 'FULL', label: 'Full Forensic Trail', desc: 'Logs every query, screen view, and metadata interaction' },
                                { id: 'IMMUTABLE', label: 'Immutable Blockchain Sync', desc: 'Cryptographically hashed logs mirrored to regulated ledger' }
                            ].map(opt => (
                                <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.audit_log_verbosity === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark'
                                    }`}>
                                    <input
                                        type="radio"
                                        className="size-4 border-border-dark bg-transparent text-accent-stressed"
                                        checked={formData.audit_log_verbosity === opt.id}
                                        onChange={() => updateFormData({ audit_log_verbosity: opt.id })}
                                    />
                                    <div>
                                        <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold">{opt.desc}</p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </section>

                    <section className="bg-white/3 border border-border-dark rounded-xl p-6 flex items-start gap-6">
                        <div className="p-3 bg-white/5 rounded-2xl">
                            <History className="size-10 text-slate-500" />
                        </div>
                        <div>
                            <h3 className="text-xs uppercase font-black tracking-widest text-slate-400 mb-2">Immutable Trail Notice</h3>
                            <p className="text-[10px] text-slate-500 leading-relaxed max-w-md">
                                Regulatory access logs are stored in an <span className="text-white font-bold">Immutable Append-Only Ledger</span>. Neither the Fibra Executive nor PARADOX system admins can modify or delete these records.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/regulator/step-6')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Integration
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen7;
