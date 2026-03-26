import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full border-t border-white/10 bg-[#0f121a] relative z-20 overflow-hidden">
            {/* Subtle glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-blue-500/10 blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 md:pt-16 pb-6 sm:pb-8">
                <div className="h-4 sm:h-8" aria-hidden="true" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-12">
                    {/* Brand — full width on mobile */}
                    <div className="col-span-2 text-left">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                                <div className="text-white font-bold text-sm">P</div>
                            </div>
                            <span className="text-xl font-bold tracking-widest text-white">PARADOX</span>
                        </div>
                        <p className="text-slate-400 text-sm max-w-sm mb-4 sm:mb-6 leading-relaxed">
                            The premier Command Center for Real Estate Investment Trusts. Unifying finance, risk, and ESG into one powerful interface.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4 sm:mb-6 text-sm sm:text-base">Product</h4>
                        <ul className="space-y-3 sm:space-y-4 text-slate-400 text-sm">
                            <li><a href="#features" className="hover:text-blue-400 transition-colors">Features</a></li>
                            <li><a href="#solutions" className="hover:text-blue-400 transition-colors">Solutions</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Security</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4 sm:mb-6 text-sm sm:text-base">Company</h4>
                        <ul className="space-y-3 sm:space-y-4 text-slate-400 text-sm">
                            <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Support</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-center sm:text-left">
                    <p className="text-slate-500 text-xs sm:text-sm">
                        © {new Date().getFullYear()} PARADOX Enterprise Suite. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">𝕏</a>
                        <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">in</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
