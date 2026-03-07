import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Shield, MapPin, Landmark } from 'lucide-react';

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

const Screen1 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/regulator/step-2');
        }
    };

    const validate = () => {
        return (
            formData.regulatory_body &&
            formData.jurisdiction &&
            formData.official_role &&
            formData.authority_level
        );
    };

    return (
        <OnboardingLayout currentStep={1} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">Regulatory Authority Identification</h2>
                <p className="text-slate-400 text-sm mb-8">Establish your official credentials and jurisdictional scope for systemic oversight.</p>

                <div className="space-y-6">
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500">Official Regulatory Body *</label>
                            <div className="relative">
                                <Landmark className="absolute left-3 top-3 size-5 text-slate-500" />
                                <select
                                    className="onboarding-input pl-10"
                                    value={formData.regulatory_body || ''}
                                    onChange={(e) => updateFormData({ regulatory_body: e.target.value })}
                                >
                                    <option value="">Select body...</option>
                                    <option value="CNBV">CNBV (Mexico)</option>
                                    <option value="SEC">SEC (US)</option>
                                    <option value="FINRA">FINRA</option>
                                    <option value="ESMA">ESMA (EU)</option>
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500">Primary Jurisdiction *</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 size-5 text-slate-500" />
                                <input
                                    type="text"
                                    className="onboarding-input pl-10"
                                    placeholder="e.g. Mexico City / Federal"
                                    value={formData.jurisdiction || ''}
                                    onChange={(e) => updateFormData({ jurisdiction: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Official Mandate</h3>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500">Professional Title *</label>
                            <input
                                type="text"
                                className="onboarding-input"
                                placeholder="e.g. Senior Oversight Officer"
                                value={formData.official_role || ''}
                                onChange={(e) => updateFormData({ official_role: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-slate-500">Authority Level *</label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                {[
                                    { id: 'VIEW', label: 'Monitor Only', icon: 'visibility' },
                                    { id: 'AUDIT', label: 'Audit / Evidence', icon: 'account_tree' },
                                    { id: 'ENFORCE', label: 'Enforcement', icon: 'gavel' }
                                ].map(opt => (
                                    <button
                                        key={opt.id}
                                        onClick={() => updateFormData({ authority_level: opt.id })}
                                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${formData.authority_level === opt.id
                                                ? 'bg-accent-stressed/10 border-accent-stressed text-white'
                                                : 'bg-white/5 border-border-dark text-slate-400 hover:border-slate-500'
                                            }`}
                                    >
                                        <span className="material-symbols-outlined text-2xl">{opt.icon}</span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest">{opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="p-4 rounded-xl bg-accent-stressed/5 border border-accent-stressed/20 flex items-start gap-4">
                        <Shield className="size-6 text-accent-stressed shrink-0 mt-1" />
                        <div>
                            <p className="text-xs font-bold text-slate-200 mb-1">Regulatory Override Notice</p>
                            <p className="text-[10px] text-slate-500 leading-normal">
                                Access granted under this profile bypasses standard data privacy tiers for system-wide risk monitoring. All actions are logged to the immutable Audit Trail.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="flex justify-end mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Frameworks
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen1;
