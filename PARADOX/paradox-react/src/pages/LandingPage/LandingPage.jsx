import React from 'react';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import AudienceSection from './sections/AudienceSection';
import Footer from './sections/Footer';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-[var(--color-background-dark)] text-slate-200 font-sans selection:bg-blue-500/30 relative">

            {/* Global Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[0%] left-[50%] -translate-x-[50%] w-[100%] max-w-4xl h-[500px] rounded-full bg-blue-500/10 blur-[150px] opacity-70" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center w-full">
                {/* Navbar */}
                <nav className="fixed top-0 left-0 right-0 w-full bg-[var(--color-background-dark)]/80 backdrop-blur-md border-b border-white/5 z-50">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                                <div className="text-white font-bold text-sm">P</div>
                            </div>
                            <span className="text-xl font-bold tracking-widest text-white">PARADOX</span>
                        </div>

                        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
                            <a href="#features" className="hover:text-white transition-colors">Features</a>
                            <a href="#audience" className="hover:text-white transition-colors">Solutions</a>
                        </div>

                        <div className="flex gap-4">
                            <a href="/login" className="btn-secondary text-sm !py-2 !px-4 hidden sm:flex">Log In</a>
                            <a href="/signup" className="btn-primary text-sm !py-2 !px-4 shadow-[0_0_15px_rgba(59,130,246,0.4)]">Get Started</a>
                        </div>
                    </div>
                </nav>

                <div className="w-full mt-20"> {/* Offset for fixed navbar */}
                    <HeroSection />
                    <FeaturesSection />
                    <AudienceSection />
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default LandingPage;
