import React from 'react';

const HeroSection = () => {
    return (
        <section className="relative w-full max-w-7xl mx-auto px-6 pt-24 pb-48 md:pb-64 flex flex-col items-center justify-center text-center z-10">

            {/* Text Content */}
            <div className="flex flex-col items-center max-w-4xl mx-auto">

                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[var(--color-surface)] border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-widest mb-10 shadow-lg backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_#60a5fa]"></span>
                    AI-Driven Rules Engine • PARADOX V1.0
                </div>

                <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-white leading-tight mb-8 drop-shadow-lg">
                    Know Before You Invest.
                </h1>

                <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-5xl leading-relaxed font-light text-center mx-auto">
                    An enterprise AI-driven rules engine built to empower Real Estate Investment Trusts.
                    Monitor financial performance, measure risk exposure, and ensure Environmental, Social, and Governance (ESG) compliance in real-time.
                    Experience total transparency, make informed decisions, and help the universe with our premium platform.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center mb-24">
                    <a href="/signup" className="btn-primary flex items-center justify-center text-base uppercase tracking-widest font-semibold px-10 py-4 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:-translate-y-0.5 transition-all">
                        Start Free Trial
                    </a>
                    <a href="/login" className="flex items-center justify-center text-base uppercase tracking-widest font-medium px-10 py-4 text-white bg-[var(--color-surface)] border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all gap-3 group rounded-lg">
                        Book a Demo
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>



        </section>
    );
};

export default HeroSection;
