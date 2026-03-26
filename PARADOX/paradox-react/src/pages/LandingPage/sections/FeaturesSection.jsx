import React from 'react';

const features = [
    {
        title: "AI-Powered Portfolio Analysis",
        stats: "Automatically track Assets Under Management (AUM) across $4.24 Billion. Evaluate 94.2% Average Occupancy with AI-driven geographic intelligence.",
        icon: "apartment",
        colors: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" }
    },
    {
        title: "Predictive Financial Metrics",
        stats: "Forecast Net Operating Income (NOI) at the asset level. Monitor Earnings Before Interest, Taxes, Depreciation, and Amortization (EBITDA) Margins sustained at 42.5%.",
        icon: "pie_chart",
        colors: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20" }
    },
    {
        title: "Proactive Risk Management",
        stats: "Model probability vs. impact proactively with $42.5 Million Total Debt at Risk. Secure exactly 88% Investment Grade Tenant Credit across your holdings.",
        icon: "shield",
        colors: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" }
    },
    {
        title: "Global ESG Oversight",
        stats: "Automate Environmental, Social, and Governance (ESG) tracking. Ensure 98% Overall Regulatory Compliance via 88% Monitoring, Reporting & Verification (MRV).",
        icon: "eco",
        colors: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" }
    },
    {
        title: "Automated Compliance",
        stats: "Streamline regulatory adherence across all operational jurisdictions. Generate audit-ready documentation and monitor strict framework alignment in real-time.",
        icon: "fact_check",
        colors: { bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/20" }
    }
];

const FeaturesSection = () => {
    return (
        <section id="features" className="w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 py-16 sm:py-28 md:py-40 z-10">
            <div className="py-8 sm:py-14 md:py-20">
                <div className="glass-card py-10 px-6 sm:py-16 sm:px-10 md:py-20 md:px-14 rounded-2xl border border-white/10 flex flex-col items-center text-center">
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-medium text-white mb-4 sm:mb-6">Absolute Clarity, Boxed in Premium.</h2>
                    <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-5xl mx-auto font-light leading-relaxed">
                        PARADOX replaces fragmented spreadsheets with a powerful, centralized intelligence platform built explicitly for Real Estate Investment Trusts.
                    </p>
                </div>
            </div>
            <div className="h-6 md:h-8" aria-hidden="true" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {features.map((feature, idx) => (
                    <div
                        key={idx}
                        className="glass-card py-10 px-8 sm:py-14 sm:px-10 md:py-20 md:px-14 flex flex-col w-full break-words group hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.03] transition-all duration-300 relative overflow-hidden rounded-xl border border-white/10"
                    >
                        {/* Soft background glow on hover */}
                        <div className={`absolute top-0 right-0 w-48 h-48 rounded-full ${feature.colors.bg} blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none`}></div>

                        {/* Icon */}
                        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border ${feature.colors.border} ${feature.colors.bg} ${feature.colors.text} mb-6 shadow-inner`}>
                            <span className="material-symbols-outlined text-xl sm:text-2xl">{feature.icon}</span>
                        </div>

                        {/* Content */}
                        <div className="min-w-0 flex flex-col">
                            <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-white mb-3 sm:mb-4 break-words">{feature.title}</h3>
                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light whitespace-normal break-words">
                                {feature.stats}
                            </p>
                        </div>

                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturesSection;
