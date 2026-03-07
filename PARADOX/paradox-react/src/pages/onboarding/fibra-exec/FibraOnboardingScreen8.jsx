import React, { useState } from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Rocket, Sparkles, LayoutDashboard, FileText, Settings } from 'lucide-react';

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

const Screen8 = () => {
    const { formData } = useOnboarding();
    const navigate = useNavigate();
    const [isInitializing, setIsInitializing] = useState(false);

    const handleFinish = () => {
        setIsInitializing(true);
        // Simulate dashboard initialization
        setTimeout(() => {
            window.location.href = '/dashboard'; // Redirect to main app
        }, 3000);
    };

    return (
        <OnboardingLayout currentStep={8} totalSteps={8} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-8 text-center relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-baseline to-transparent" />
                <div className="absolute -top-24 -right-24 size-64 bg-accent-baseline/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 size-64 bg-accent-accel/5 rounded-full blur-3xl" />

                <div className="relative z-10">
                    <div className="size-20 bg-accent-baseline/20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                        <Sparkles className="size-10 text-accent-baseline animate-pulse" />
                    </div>

                    <h2 className="text-3xl font-black mb-2">Configuration Complete</h2>
                    <p className="text-slate-400 max-w-md mx-auto mb-6">
                        Your PARADOX workspace for <span className="text-white font-bold">{formData.fibra_name || 'Your FIBRA'}</span> has been calibrated based on your executive profile.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 text-left">
                        <div className="p-4 rounded-xl bg-white/5 border border-border-dark">
                            <LayoutDashboard className="size-5 text-accent-baseline mb-3" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Dashboard</p>
                            <p className="text-xs text-slate-200">Personalized with {formData.monitored_kpis?.length || 0} core KPI tiles.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-border-dark">
                            <FileText className="size-5 text-accent-accel mb-3" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Reporting</p>
                            <p className="text-xs text-slate-200">{formData.default_export_template || 'Executive'} template set as default.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-border-dark">
                            <Settings className="size-5 text-accent-stressed mb-3" />
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Logic</p>
                            <p className="text-xs text-slate-200">{formData.risk_appetite || 'Moderate'} risk profile applied.</p>
                        </div>
                    </div>

                    {!isInitializing ? (
                        <div className="space-y-4">
                            <button
                                className="w-full btn-primary py-4 flex items-center justify-center gap-3 text-lg"
                                onClick={handleFinish}
                            >
                                Launch Workspace
                                <Rocket className="size-6" />
                            </button>
                            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">
                                Secure session expires in 24h
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6 py-4">
                            <div className="flex justify-center gap-1">
                                {[0, 1, 2].map(i => (
                                    <div
                                        key={i}
                                        className="size-2 bg-accent-baseline rounded-full animate-bounce"
                                        style={{ animationDelay: `${i * 0.1}s` }}
                                    />
                                ))}
                            </div>
                            <p className="text-sm font-bold text-accent-baseline uppercase tracking-widest animate-pulse">
                                Initializing Analytics Engine...
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen8;
