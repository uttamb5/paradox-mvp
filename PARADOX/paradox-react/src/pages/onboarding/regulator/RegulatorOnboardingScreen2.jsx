import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Scale, FileText } from 'lucide-react';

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

const Screen2 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        if (validate()) {
            navigate('/onboarding/regulator/step-3');
        }
    };

    const validate = () => {
        return (
            formData.primary_framework &&
            formData.oversight_mandates?.length > 0 &&
            formData.legal_authority_citation
        );
    };

    const toggleMandate = (mandate) => {
        const current = formData.oversight_mandates || [];
        const next = current.includes(mandate)
            ? current.filter(m => m !== mandate)
            : [...current, mandate];
        updateFormData({ oversight_mandates: next });
    };

    return (
        <OnboardingLayout currentStep={2} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">Regulatory Framework & Mandates</h2>
                <p className="text-slate-400 text-sm mb-8">Define the legal frameworks and specific oversight mandates that govern your monitoring activities.</p>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Primary Regulatory Framework</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {[
                                { id: 'LTV', label: 'LTV & Leverage Framework', desc: 'Prudential limits and debt monitoring' },
                                { id: 'SOLVENCY', label: 'Solvency & Capital', desc: 'Capital adequacy and liquidity' },
                                { id: 'MARKET', label: 'Market Integrity', desc: 'Transparency and disclosure oversight' },
                                { id: 'ESG', label: 'ESG Compliance', desc: 'Sustainable finance regulatory standards' }
                            ].map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => updateFormData({ primary_framework: opt.id })}
                                    className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all ${formData.primary_framework === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                        }`}
                                >
                                    <div className={`p-2 rounded-lg ${formData.primary_framework === opt.id ? 'bg-accent-stressed text-white' : 'bg-white/5 text-slate-500'}`}>
                                        <BookOpen className="size-5" />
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
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Specific Mandates</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {[
                                'Systemic Risk Identification',
                                'Asset Quality Review (AQR)',
                                'Anti-Money Laundering (AML)',
                                'Investor Protection',
                                'Concentration Risk Monitoring',
                                'Liquidity Stress Testing'
                            ].map(mandate => (
                                <label key={mandate} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-border-dark cursor-pointer hover:bg-white/10 transition-all">
                                    <input
                                        type="checkbox"
                                        className="size-4 rounded border-border-dark bg-transparent text-accent-stressed"
                                        checked={formData.oversight_mandates?.includes(mandate) || false}
                                        onChange={() => toggleMandate(mandate)}
                                    />
                                    <span className="text-sm text-slate-300">{mandate}</span>
                                </label>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Legal Authority Citation</h3>
                        <div className="relative">
                            <Scale className="absolute left-3 top-3.5 size-5 text-slate-500" />
                            <textarea
                                className="onboarding-input pl-10 min-h-[100px] py-3"
                                placeholder="e.g. Article 45 BIS of the Securities Market Law... "
                                value={formData.legal_authority_citation || ''}
                                onChange={(e) => updateFormData({ legal_authority_citation: e.target.value })}
                            />
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest italic">
                            <FileText className="size-3" />
                            <span>Reference will be appended to all generated notices</span>
                        </div>
                    </section>
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/regulator/step-1')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                        disabled={!validate()}
                    >
                        Next: Data Access
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen2;
