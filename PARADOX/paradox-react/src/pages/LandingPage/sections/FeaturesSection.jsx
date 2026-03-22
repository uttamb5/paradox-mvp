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
        <section id="features" className="w-full max-w-7xl mx-auto px-8 md:px-12 py-40 md:py-56 z-10">
            <div className="py-16 md:py-24">
                <div className="glass-card py-16 px-10 md:py-20 md:px-14 rounded-2xl border border-white/10 flex flex-col items-center text-center">
                    <h2 className="text-2xl md:text-4xl font-medium text-white mb-6">Absolute Clarity, Boxed in Premium.</h2>
                    <p className="text-slate-400 text-lg max-w-5xl mx-auto font-light leading-relaxed">
                        PARADOX replaces fragmented spreadsheets with a powerful, centralized intelligence platform built explicitly for Real Estate Investment Trusts.
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-16">
                {features.map((feature, idx) => (
                    <div
                        key={idx}
                        className="glass-card py-20 px-12 md:py-24 md:px-16 flex flex-col min-w-[300px] flex-1 max-w-2xl break-words group hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.03] transition-all duration-300 relative overflow-hidden"
                    >
                        {/* Soft background glow on hover */}
                        <div className={`absolute top-0 right-0 w-48 h-48 rounded-full ${feature.colors.bg} blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none`}></div>

                        {/* Top Row: Icon Container */}
                        <div className={`mx-auto w-14 h-14 rounded-2xl flex items-center justify-center border ${feature.colors.border} ${feature.colors.bg} ${feature.colors.text} mb-8 shadow-inner`}>
                            <span className="material-symbols-outlined text-2xl">{feature.icon}</span>
                        </div>

                        {/* Bottom Row: Content */}
                        <div className="min-w-0 flex flex-col items-center text-center">
                            <h3 className="text-2xl font-medium text-white mb-4 break-words">{feature.title}</h3>
                            <p className="text-slate-300 text-base leading-relaxed font-light whitespace-normal break-words">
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
