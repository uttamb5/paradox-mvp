import React, { useState } from 'react';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import AudienceSection from './sections/AudienceSection';
import Footer from './sections/Footer';

const LandingPage = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[var(--color-background-dark)] text-slate-200 font-sans selection:bg-blue-500/30 relative">

            {/* Global Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[0%] left-[50%] -translate-x-[50%] w-[100%] max-w-4xl h-[500px] rounded-full bg-blue-500/10 blur-[150px] opacity-70" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center w-full">
                {/* Navbar */}
                <nav className="fixed top-0 left-0 right-0 w-full bg-[var(--color-background-dark)]/90 backdrop-blur-md border-b border-white/5 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                                <div className="text-white font-bold text-sm">P</div>
                            </div>
                            <span className="text-xl font-bold tracking-widest text-white">PARADOX</span>
                        </div>

                        {/* Desktop links */}
                        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
                            <a href="#features" className="hover:text-white transition-colors">Features</a>
                            <a href="#audience" className="hover:text-white transition-colors">Solutions</a>
                        </div>

                        {/* Desktop CTA */}
                        <div className="hidden sm:flex gap-3">
                            <a href="/login" className="btn-secondary text-sm !py-2 !px-4">Log In</a>
                            <a href="/signup" className="btn-primary text-sm !py-2 !px-4 shadow-[0_0_15px_rgba(59,130,246,0.4)]">Get Started</a>
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            className="sm:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </button>
                    </div>

                    {/* Mobile menu dropdown */}
                    {mobileMenuOpen && (
                        <div className="sm:hidden bg-[var(--color-background-dark)]/95 backdrop-blur-md border-t border-white/5 px-4 py-6 flex flex-col gap-4">
                            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 text-base hover:text-white transition-colors py-2">Features</a>
                            <a href="#audience" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 text-base hover:text-white transition-colors py-2">Solutions</a>
                            <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
                                <a href="/login" className="btn-secondary text-sm text-center py-3">Log In</a>
                                <a href="/signup" className="btn-primary text-sm text-center py-3 shadow-[0_0_15px_rgba(59,130,246,0.4)]">Get Started</a>
                            </div>
                        </div>
                    )}
                </nav>

                <div className="w-full mt-16 md:mt-20"> {/* Offset for fixed navbar */}
                    <HeroSection />
                    <div className="h-4 md:h-8" aria-hidden="true" />
                    <FeaturesSection />
                    <div className="h-4 md:h-8" aria-hidden="true" />
                    <AudienceSection />
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default LandingPage;
