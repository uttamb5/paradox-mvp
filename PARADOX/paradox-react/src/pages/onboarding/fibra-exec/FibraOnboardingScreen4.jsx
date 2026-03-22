import React, { useState } from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, PlayCircle, Map, Target, Settings, Calendar, DownloadCloud, Bell, Activity } from 'lucide-react';

const FIBRA_EXEC_STEPS = [
    'Role & Context',
    'Essential KPIs',
    'Governance Quick-Config',
    'Completion'
];

const Screen4 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Initial state based on formData
    React.useEffect(() => {
        if (!formData.guided_tour_preference) updateFormData({ guided_tour_preference: 'START_NOW' });
        if (!formData.first_action) updateFormData({ first_action: 'IMPORT_DATA' });

        if (!formData.first_workflow) {
            // Smart default based on responsibilities
            const resps = formData.decision_responsibilities || [];
            if (resps.includes('Strategic planning and goal-setting')) updateFormData({ first_workflow: 'PORTFOLIO_REVIEW' });
            else if (resps.includes('Capital raises and financing decisions')) updateFormData({ first_workflow: 'CAPITAL_RAISE' });
            else if (resps.includes('Portfolio acquisitions and dispositions')) updateFormData({ first_workflow: 'ACQUISITION' });
            else updateFormData({ first_workflow: 'ALERT_RESPONSE' });
        }
    }, []);

    const handleComplete = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            // Typically this would hit an API to finalize onboarding status and provision the generated Dashboard JSON blob. 
            // In a real application, we would await an API Promise.
            navigate('/launchpad');
        }, 2000);
    };

    const isValid = formData.guided_tour_preference && formData.first_workflow && formData.first_action;

    return (
        <OnboardingLayout currentStep={4} totalSteps={4} stepTitles={FIBRA_EXEC_STEPS}>
            {isSubmitting ? (
                <div className="glass-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                    <div className="size-16 rounded-full border-4 border-accent-baseline border-t-transparent animate-spin mb-6"></div>
                    <h2 className="text-3xl font-bold mb-2 text-white">Initializing your dashboard...</h2>
                    <p className="text-slate-400">Applying your preferences and provisioning your workspace</p>

                    <div className="mt-12 space-y-4 w-full max-w-xs mx-auto text-left">
                        <div className="flex items-center gap-4 text-slate-300">
                            <CheckCircle2 className="text-emerald-500" size={20} />
                            <span className="text-sm font-bold">Configuring 3 KPI tiles</span>
                        </div>
                        <div className="flex items-center gap-4 text-slate-300">
                            <CheckCircle2 className="text-emerald-500" size={20} />
                            <span className="text-sm font-bold">Enabling decision modules</span>
                        </div>
                        <div className="flex items-center gap-4 text-slate-300">
                            <CheckCircle2 className="text-emerald-500" size={20} />
                            <span className="text-sm font-bold">Activating alert workflows</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="glass-card p-6 border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.05)] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-baseline via-emerald-500 to-accent-baseline"></div>

                    <div className="text-center mb-10 pt-4">
                        <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 rounded-full mb-6">
                            <CheckCircle2 className="text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" size={40} />
                        </div>
                        <h2 className="text-3xl font-black tracking-tight mb-3 text-white">Your Personalized Dashboard is Ready</h2>
                        <p className="text-slate-400 text-sm max-w-lg mx-auto">We've configured your platform based on your preferences. Let's finish setting up your immediate next steps before you dive in.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {/* Guided Tour Offer */}
                        <div className="bg-white/5 border border-border-dark p-5 rounded-xl space-y-4 shadow-lg">
                            <div className="flex items-center gap-3 border-b border-border-dark pb-3">
                                <div className="p-2 bg-accent-baseline/10 rounded-md">
                                    <Map className="text-accent-baseline" size={18} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-200">Take a Guided Tour?</h3>
                                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">5-Minute Walkthrough</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {[
                                    { id: 'START_NOW', label: 'Yes, start now', icon: PlayCircle },
                                    { id: 'SKIP', label: "No, explore on my own", icon: Settings },
                                    { id: 'SCHEDULE_LATER', label: 'Schedule for later', icon: Calendar }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.guided_tour_preference === opt.id ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-transparent border-transparent hover:bg-white/5'}`}>
                                        <input type="radio" className="size-4 border-border-dark bg-transparent text-accent-baseline focus:ring-accent-baseline" checked={formData.guided_tour_preference === opt.id} onChange={() => updateFormData({ guided_tour_preference: opt.id })} />
                                        <span className="text-xs font-bold text-slate-300">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* First Workflow */}
                        <div className="bg-white/5 border border-border-dark p-5 rounded-xl space-y-4 shadow-lg">
                            <div className="flex items-center gap-3 border-b border-border-dark pb-3">
                                <div className="p-2 bg-amber-500/10 rounded-md">
                                    <Target className="text-amber-500" size={18} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-200">First Workflow to Explore</h3>
                                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Where to start</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {[
                                    { id: 'PORTFOLIO_REVIEW', label: 'Monthly Portfolio Review' },
                                    { id: 'CAPITAL_RAISE', label: 'Capital Raise Decision' },
                                    { id: 'ACQUISITION', label: 'Asset Acquisition Screening' },
                                    { id: 'ALERT_RESPONSE', label: 'Alert Response Workflow' }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.first_workflow === opt.id ? 'bg-amber-500/10 border-amber-500' : 'bg-transparent border-transparent hover:bg-white/5'}`}>
                                        <input type="radio" className="size-4 border-border-dark bg-transparent text-amber-500 focus:ring-amber-500" checked={formData.first_workflow === opt.id} onChange={() => updateFormData({ first_workflow: opt.id })} />
                                        <span className="text-xs font-bold text-slate-300">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* First Action */}
                        <div className="bg-white/5 border border-border-dark p-5 rounded-xl space-y-4 shadow-lg">
                            <div className="flex items-center gap-3 border-b border-border-dark pb-3">
                                <div className="p-2 bg-emerald-500/10 rounded-md">
                                    <Activity className="text-emerald-500" size={18} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-200">Set Up Your First Action</h3>
                                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Immediate next step</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {[
                                    { id: 'IMPORT_DATA', label: 'Import portfolio data', icon: DownloadCloud },
                                    { id: 'SCHEDULE_REPORT', label: 'Schedule board report', icon: Calendar },
                                    { id: 'CONFIG_ALERTS', label: 'Configure alert notifications', icon: Bell },
                                    { id: 'REVIEW_STRESS', label: 'Review stress scenarios', icon: Activity }
                                ].map(opt => (
                                    <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${formData.first_action === opt.id ? 'bg-emerald-500/10 border-emerald-500' : 'bg-transparent border-transparent hover:bg-white/5'}`}>
                                        <input type="radio" className="size-4 border-border-dark bg-transparent text-emerald-500 focus:ring-emerald-500" checked={formData.first_action === opt.id} onChange={() => updateFormData({ first_action: opt.id })} />
                                        <div className="flex items-center gap-2">
                                            <opt.icon size={12} className="text-slate-500" />
                                            <span className="text-xs font-bold text-slate-300">{opt.label}</span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center mt-10 pt-8 border-t border-border-dark">
                        <button className="btn-primary w-full max-w-md py-4 text-base font-black tracking-wide shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-shadow" onClick={handleComplete} disabled={!isValid}>
                            Complete Onboarding
                        </button>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-4">
                            By completing, you agree to PARADOX Terms of Service and Privacy Policy
                        </p>
                        <button className="text-xs font-bold text-slate-500 hover:text-white transition-colors mt-6 underline" onClick={() => navigate('/onboarding/fibra-exec/step-3')}>
                            Wait, let me go back
                        </button>
                    </div>
                </div>
            )}
        </OnboardingLayout>
    );
};

export default Screen4;
