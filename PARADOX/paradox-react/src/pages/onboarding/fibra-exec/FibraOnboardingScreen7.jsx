import React from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Database, Users, Plus, Check, ShieldCheck } from 'lucide-react';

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

const Screen7 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const handleNext = () => {
        navigate('/onboarding/fibra-exec/step-8');
    };

    const toggleTeamMember = (role) => {
        const current = formData.team_roles || [];
        const next = current.includes(role)
            ? current.filter(r => r !== role)
            : [...current, role];
        updateFormData({ team_roles: next });
    };

    const DATA_SOURCES = [
        { id: 'sap', name: 'SAP S/4HANA', type: 'ERP' },
        { id: 'mri', name: 'MRI Software', type: 'PropTech' },
        { id: 'excel', name: 'Excel / CSV', type: 'Manual' },
        { id: 'custom', name: 'Custom API', type: 'Modern' }
    ];

    return (
        <OnboardingLayout currentStep={7} totalSteps={8} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Data Integration & Team Access</h2>
                <p className="text-slate-400 text-sm mb-4">Connect your primary data sources and invite core team members to the workspace.</p>

                <div className="space-y-6">
                    {/* Data Sources */}
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Connect Data Sources</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {DATA_SOURCES.map(source => {
                                const isSelected = formData.data_source === source.id;
                                return (
                                    <button
                                        key={source.id}
                                        onClick={() => updateFormData({ data_source: source.id })}
                                        className={`flex flex-col items-center gap-3 p-4 rounded-xl border transition-all ${isSelected ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark hover:border-slate-600'
                                            }`}
                                    >
                                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-accent-baseline text-white' : 'bg-white/5 text-slate-500'}`}>
                                            <Database className="size-5" />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[11px] font-bold text-slate-200">{source.name}</p>
                                            <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{source.type}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Team Access */}
                    <section>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Core Team Roles</h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Select roles to pre-configure invitations:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {[
                                { id: 'ANALYST', label: 'Financial Analyst', icon: Users },
                                { id: 'COMPLIANCE', label: 'Compliance Officer', icon: ShieldCheck },
                                { id: 'ASSET_MGR', label: 'Asset Manager', icon: Database },
                                { id: 'CONTROLLER', label: 'Fund Controller', icon: Plus }
                            ].map(role => {
                                const isSelected = formData.team_roles?.includes(role.id);
                                return (
                                    <button
                                        key={role.id}
                                        onClick={() => toggleTeamMember(role.id)}
                                        className={`flex items-center gap-4 p-3 rounded-lg border transition-all ${isSelected ? 'bg-accent-baseline/10 border-accent-baseline' : 'bg-white/5 border-border-dark'
                                            }`}
                                    >
                                        <div className={`p-2 rounded-md ${isSelected ? 'bg-accent-baseline text-white' : 'bg-white/5 text-slate-500'}`}>
                                            <role.icon className="size-4" />
                                        </div>
                                        <span className={`text-sm font-bold ${isSelected ? 'text-slate-100' : 'text-slate-400'}`}>{role.label}</span>
                                        {isSelected && <Check className="ml-auto size-4 text-accent-baseline" />}
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Team Email Invitation */}
                    <section className="bg-white/3 border border-border-dark rounded-xl p-4 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3">
                            <ShieldCheck className="size-16 text-white/5 -rotate-12" />
                        </div>
                        <h3 className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-2">Security Protocol</h3>
                        <p className="text-xs text-slate-400 leading-relaxed mb-4 max-w-md">
                            Invitations will be sent via secure link. All team members must complete multi-factor authentication (MFA) to access the FIBRA dashboard.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                className="onboarding-input flex-1"
                                placeholder="colleague@fibra.com"
                            />
                            <button className="bg-white/5 hover:bg-white/10 px-4 rounded-lg border border-border-dark text-[10px] font-bold uppercase tracking-widest transition-all">
                                Send Invite
                            </button>
                        </div>
                    </section>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark">
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={() => navigate('/onboarding/fibra-exec/step-6')}
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button
                        className="btn-primary flex items-center gap-2"
                        onClick={handleNext}
                    >
                        Final Step: Completion
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen7;
