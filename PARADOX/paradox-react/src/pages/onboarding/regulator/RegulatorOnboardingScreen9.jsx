import React, { useState } from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Shield, CheckCircle2, BarChart3, Fingerprint, Cpu } from 'lucide-react';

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

const Screen9 = () => {
    const { formData } = useOnboarding();
    const navigate = useNavigate();
    const [isInitializing, setIsInitializing] = useState(false);

    const handleFinish = () => {
        setIsInitializing(true);
        // Simulate regulatory terminal initialization
        setTimeout(() => {
            window.location.href = '/regulatory-terminal';
        }, 3000);
    };

    return (
        <OnboardingLayout currentStep={9} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-12 text-center relative overflow-hidden ring-2 ring-accent-stressed/20">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-stressed to-transparent" />
                <div className="absolute -top-24 -right-24 size-64 bg-accent-stressed/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 size-64 bg-accent-stressed/5 rounded-full blur-3xl" />

                <div className="relative z-10">
                    <div className="size-20 bg-accent-stressed/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(245,158,11,0.2)] border border-accent-stressed/30">
                        <Shield className="size-10 text-accent-stressed animate-pulse" />
                    </div>

                    <h2 className="text-3xl font-black mb-4">Oversight Credentials Active</h2>
                    <p className="text-slate-400 max-w-md mx-auto mb-10">
                        The <span className="text-white font-bold">{formData.regulatory_body || 'Regulatory'}</span> terminal has been configured for <span className="text-white font-bold">{formData.jurisdiction || 'your jurisdiction'}</span>.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-left">
                        <div className="p-4 rounded-xl bg-white/5 border border-border-dark">
                            <Fingerprint className="size-5 text-accent-stressed mb-3" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Access Tier</p>
                            <p className="text-xs text-slate-200">{formData.data_access_level === 'TIER_3' ? 'Full Forensic' : 'Standard Oversight'}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-border-dark">
                            <BarChart3 className="size-5 text-accent-stressed mb-3" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Monitoring</p>
                            <p className="text-xs text-slate-200">{formData.monitored_risk_indicators?.length || 0} Risk Inductors active.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-border-dark">
                            <Cpu className="size-5 text-accent-stressed mb-3" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Integration</p>
                            <p className="text-xs text-slate-200">{formData.integration_format || 'JSON'} API enabled.</p>
                        </div>
                    </div>

                    {!isInitializing ? (
                        <div className="space-y-4">
                            <button
                                className="w-full btn-primary bg-accent-stressed hover:bg-amber-600 py-4 flex items-center justify-center gap-3 text-lg"
                                onClick={handleFinish}
                            >
                                Access Regulatory Terminal
                                <CheckCircle2 className="size-6" />
                            </button>
                            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                                <span className="size-1.5 bg-green-500 rounded-full animate-ping" />
                                Immutable Audit Trail Active
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6 py-4">
                            <div className="flex justify-center gap-1">
                                {[0, 1, 2].map(i => (
                                    <div
                                        key={i}
                                        className="size-2 bg-accent-stressed rounded-full animate-bounce"
                                        style={{ animationDelay: `${i * 0.1}s` }}
                                    />
                                ))}
                            </div>
                            <p className="text-sm font-bold text-accent-stressed uppercase tracking-widest animate-pulse">
                                Synchronizing Ledger...
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen9;
