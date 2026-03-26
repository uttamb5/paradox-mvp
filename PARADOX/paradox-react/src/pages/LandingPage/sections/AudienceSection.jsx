import React from 'react';

const audiences = [
    {
        role: "Investors",
        headline: "Unprecedented Transparency.",
        description: "Provide stakeholders with comprehensive visibility into fund performance. Harness AI to monitor Assets Under Management (AUM) and deliver living, premium reporting.",
        icon: "account_balance",
        color: "text-emerald-400"
    },
    {
        role: "Executives",
        headline: "Strategic Capital Planning.",
        description: "Operate with absolute, top-down portfolio visibility. Use our rules engine to stress-test your portfolio across intelligent baseline, stressed, and accelerated financial models.",
        icon: "insights",
        color: "text-blue-400"
    },
    {
        role: "Regulators",
        headline: "Immutable Audit Trails.",
        description: "Streamline oversight with automated ESG scorecards. Guarantee 98% regulatory accuracy and transparent Monitoring, Reporting & Verification (MRV).",
        icon: "gavel",
        color: "text-purple-400"
    }
];

const AudienceSection = () => {
    return (
        <section id="audience" className="w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 py-16 sm:py-28 md:py-40 mb-8 sm:mb-16 md:mb-24 z-10">
            <div className="py-8 sm:py-14 md:py-20">
                <div className="glass-card py-10 px-6 sm:py-16 sm:px-10 md:py-20 md:px-14 rounded-2xl border border-white/10 flex flex-col items-center text-center">
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-medium text-white mb-4 sm:mb-6">Built for Every Stakeholder.</h2>
                    <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-5xl mx-auto font-light leading-relaxed">
                        Whether allocating capital, managing diverse assets, or enforcing strict regulations—PARADOX natively adapts to your scope.
                    </p>
                </div>
            </div>
            <div className="h-6 md:h-8" aria-hidden="true" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                {audiences.map((audience, index) => (
                    <div key={index} className="glass-card flex flex-col items-center text-center min-w-0 break-words border border-white/10 rounded-2xl py-10 px-8 sm:py-16 sm:px-10 md:py-20 md:px-14 group hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl transition-all duration-300">
                        <div className={`mb-6 sm:mb-8 ${audience.color}`}>
                            <span className="material-symbols-outlined text-3xl sm:text-4xl font-light">{audience.icon}</span>
                        </div>

                        <h3 className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 break-words">
                            For {audience.role}
                        </h3>

                        <h4 className="text-lg sm:text-xl font-medium text-white mb-4 sm:mb-6 break-words">{audience.headline}</h4>

                        <p className="flex-1 text-slate-300 text-sm sm:text-base leading-relaxed font-light mb-8 sm:mb-10 whitespace-normal break-words">
                            {audience.description}
                        </p>

                        <button className="w-full py-3.5 sm:py-4 rounded-xl border border-white/10 bg-white/5 text-white text-sm sm:text-base font-medium hover:bg-white/10 transition-colors flex justify-center items-center gap-2 group-hover:border-white/20 mt-auto min-w-0">
                            <span className="truncate">Explore Features</span>
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform shrink-0">arrow_forward</span>
                        </button>
                    </div>

                ))}
            </div>
        </section>
    );
};

export default AudienceSection;
