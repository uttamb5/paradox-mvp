import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Share2, Terminal, Database, Link } from 'lucide-react';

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

const Screen8 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        navigate('/onboarding/regulator/step-9');
    };

    return (
        <OnboardingLayout currentStep={8} totalSteps={9} stepTitles={REGULATOR_STEPS}>
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-2 text-accent-stressed">External System Integration</h2>
                <p className="text-slate-400 text-sm mb-8">Establish secure API connectivity and webhook listeners for real-time data ingestion into your regulatory systems.</p>

                <div className="space-y-8">
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">API Key Provisioning</h3>
                        <div className="p-6 rounded-xl bg-black/40 border border-white/5 font-mono text-xs">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-slate-500 uppercase tracking-widest text-[10px]">Production Endpoint</span>
                                <span className="text-accent-baseline">https://api.paradox.fibras.mx/v1/regulator</span>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                                    <Terminal className="size-4 text-slate-500" />
                                    <span className="text-slate-300">PX_REG_LIVE_****************************</span>
                                    <button className="ml-auto text-accent-stressed hover:underline uppercase text-[9px] font-black">Generate</button>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Webhook Listeners</h3>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Systemic Breach Hook</label>
                                <div className="relative">
                                    <Link className="absolute left-3 top-3 size-4 text-slate-500" />
                                    <input
                                        type="text"
                                        className="onboarding-input pl-10 text-xs"
                                        placeholder="https://your-internal-api.gov/hooks/breaches"
                                        value={formData.webhook_breach || ''}
                                        onChange={(e) => updateFormData({ webhook_breach: e.target.value })}
                                    />
                                </div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase mt-4 block">Audit Log Mirror</label>
                                <div className="relative">
                                    <Share2 className="absolute left-3 top-3 size-4 text-slate-500" />
                                    <input
                                        type="text"
                                        className="onboarding-input pl-10 text-xs"
                                        placeholder="https://your-internal-api.gov/hooks/logs"
                                        value={formData.webhook_logs || ''}
                                        onChange={(e) => updateFormData({ webhook_logs: e.target.value })}
                                    />
                                </div>
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-stressed mb-4">Ingestion Format</h3>
                            <div className="grid grid-cols-1 gap-2">
                                {[
                                    { id: 'JSON', label: 'REST / JSON', icon: Database },
                                    { id: 'XBRL', label: 'XBRL Rendering', icon: Terminal },
                                    { id: 'FIX', label: 'FIX Protocol', icon: Terminal }
                                ].map(opt => (
                                    <button
                                        key={opt.id}
                                        onClick={() => updateFormData({ integration_format: opt.id })}
                                        className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${formData.integration_format === opt.id ? 'bg-accent-stressed/10 border-accent-stressed' : 'bg-white/5 border-border-dark'
                                            }`}
                                    >
                                        <opt.icon className="size-4 text-slate-500" />
                                        <span className="text-sm font-bold text-slate-200">{opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

                <div className="flex justify-between mt-12 pt-8 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/regulator/step-7')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary bg-accent-stressed hover:bg-amber-600 flex items-center gap-2"
                        onClick={handleNext}
                    >
                        Skip/Finish: Completion
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen8;
