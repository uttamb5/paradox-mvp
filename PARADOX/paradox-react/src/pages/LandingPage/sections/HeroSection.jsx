import React from 'react';

const HeroSection = () => {
    return (
        <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 md:pt-24 pb-16 sm:pb-28 md:pb-48 flex flex-col items-center justify-center text-center z-10">

            {/* Text Content */}
            <div className="flex flex-col items-center max-w-4xl mx-auto w-full">

                <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 rounded-full bg-[var(--color-surface)] border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-widest mb-6 sm:mb-10 shadow-lg backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_#60a5fa] shrink-0"></span>
                    <span className="truncate">AI-Driven Rules Engine • PARADOX V1.0</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-6xl font-normal tracking-tight text-white leading-tight mb-6 sm:mb-8 drop-shadow-lg">
                    Know Before You Invest.
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-slate-400 mb-8 sm:mb-12 max-w-2xl md:max-w-5xl leading-relaxed font-light text-center mx-auto px-2">
                    An enterprise AI-driven rules engine built to empower Real Estate Investment Trusts.
                    Monitor financial performance, measure risk exposure, and ensure ESG compliance in real-time.
                    Experience total transparency and make informed decisions.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto justify-center mb-12 sm:mb-20 md:mb-24">
                    <a href="/signup" className="btn-primary flex items-center justify-center text-sm sm:text-base uppercase tracking-widest font-semibold px-6 sm:px-10 py-3.5 sm:py-4 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:-translate-y-0.5 transition-all">
                        Start Free Trial
                    </a>
                    <a href="#" className="flex items-center justify-center text-sm sm:text-base uppercase tracking-widest font-medium px-6 sm:px-10 py-3.5 sm:py-4 text-white bg-[var(--color-surface)] border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all gap-3 group rounded-lg">
                        Book a Demo
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>

        </section>
    );
};

export default HeroSection;
