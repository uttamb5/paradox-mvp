import React, { useState, useEffect } from 'react';
import { useOnboarding } from '../../../context/OnboardingContext';
import OnboardingLayout from '../../../components/onboarding/OnboardingLayout';
import { useNavigate } from 'react-router-dom';
import { Percent, Activity, Building, TrendingUp, AlertTriangle, AlertCircle, TrendingDown, Target, MapPin } from 'lucide-react';

const FIBRA_EXEC_STEPS = [
    'Role & Context',
    'Essential KPIs',
    'Governance Quick-Config',
    'Completion'
];

// KPI Definitions based on role
const KPI_DEFAULTS = {
    'CFO': [
        { id: 'yield', name: 'Portfolio Yield', icon: Percent, target: 8.5, yellow: 8.0, red: 7.5, type: 'higher-better', unit: '%' },
        { id: 'occupancy', name: 'Occupancy Rate', icon: Building, target: 95.0, yellow: 92.0, red: 88.0, type: 'higher-better', unit: '%' },
        { id: 'leverage', name: 'Leverage (LTV)', icon: Activity, target: 45.0, yellow: 50.0, red: 55.0, type: 'lower-better', unit: '%' }
    ],
    'CEO': [
        { id: 'yield', name: 'Portfolio Yield', icon: Percent, target: 8.5, yellow: 8.0, red: 7.5, type: 'higher-better', unit: '%' },
        { id: 'noi', name: 'NOI Growth', icon: TrendingUp, target: 5.0, yellow: 3.0, red: 1.0, type: 'higher-better', unit: '%' },
        { id: 'variance', name: 'Performance Variance', icon: AlertTriangle, target: 5.0, yellow: 10.0, red: 15.0, type: 'lower-better', unit: '%' }
    ],
    'Portfolio Manager': [
        { id: 'yield', name: 'Portfolio Yield', icon: Percent, target: 8.5, yellow: 8.0, red: 7.5, type: 'higher-better', unit: '%' },
        { id: 'cap_rate', name: 'Cap Rates', icon: TrendingDown, target: 7.5, yellow: 7.0, red: 6.5, type: 'higher-better', unit: '%' },
        { id: 'geo_concentration', name: 'Geo Concentration', icon: MapPin, target: 35.0, yellow: 40.0, red: 45.0, type: 'lower-better', unit: '%' }
    ]
};

const REGULATORY_DEFAULTS = {
    max_leverage_ratio: 60.0,
    geographic_concentration_limit: 45.0,
    sector_concentration_limit: 50.0
};

const Screen2 = () => {
    const { formData, updateFormData } = useOnboarding();
    const navigate = useNavigate();

    const role = formData.executive_role && KPI_DEFAULTS[formData.executive_role] ? formData.executive_role : 'CFO';
    const suggestedKPIs = KPI_DEFAULTS[role];

    const [isCustomizing, setIsCustomizing] = useState(false);
    const [isAdjustingLimits, setIsAdjustingLimits] = useState(false);

    // We map a shallow copy so modifications to state don't mutate KPI_DEFAULTS directly
    const [kpiData, setKpiData] = useState(() => {
        if (formData.monitored_kpis && Array.isArray(formData.monitored_kpis) && formData.monitored_kpis.length > 0 && typeof formData.monitored_kpis[0] === 'object' && formData.monitored_kpis[0].id) {
            // Restore icon references if missing from serialization
            return formData.monitored_kpis.map(savedKpi => {
                const defaultSource = suggestedKPIs.find(d => d.id === savedKpi.id);
                return { ...savedKpi, icon: defaultSource ? defaultSource.icon : Target };
            });
        }
        return suggestedKPIs.map(kpi => ({ ...kpi }));
    });

    const [hardCaps, setHardCaps] = useState(() => {
        if (formData.hard_caps) return { ...formData.hard_caps };
        return { ...REGULATORY_DEFAULTS };
    });

    const [errors, setErrors] = useState({});
    const [warnings, setWarnings] = useState({});

    useEffect(() => {
        // Validation logic for custom thresholds
        const newErrors = {};
        const newWarnings = {};

        if (isCustomizing) {
            kpiData.forEach(kpi => {
                // Check missing values
                if (kpi.target === '' || kpi.yellow === '' || kpi.red === '') {
                    newErrors[kpi.id] = 'All threshold values are required.';
                    return;
                }

                // Check out-of-bounds (assuming percentages should roughly be 0-100 logically, but we allow up to 200 for growth variants)
                const t = Number(kpi.target);
                const y = Number(kpi.yellow);
                const r = Number(kpi.red);

                if (kpi.unit === '%' && (t < -100 || t > 200 || y < -100 || y > 200 || r < -100 || r > 200)) {
                    newErrors[kpi.id] = 'Values out of logical bounds.';
                    return;
                }

                if (kpi.type === 'higher-better') {
                    if (r > y || y > t) {
                        newErrors[kpi.id] = 'Thresholds must follow order: Red ≤ Yellow ≤ Target';
                    }
                } else {
                    if (t > y || y > r) {
                        newErrors[kpi.id] = 'Thresholds must follow order: Target ≤ Yellow ≤ Red';
                    }
                }
            });
        }

        if (isAdjustingLimits) {
            // Leverage limits: 40-70%
            if (hardCaps.max_leverage_ratio < 40 || hardCaps.max_leverage_ratio > 70) {
                newErrors.leverage_cap = 'Must be between 40% and 70%';
            } else if (hardCaps.max_leverage_ratio > 65) {
                newWarnings.leverage_cap = 'Warning: Exceeds CNBV regulatory limit (65%)';
            }

            // Geographic limits: 20-60%
            if (hardCaps.geographic_concentration_limit < 20 || hardCaps.geographic_concentration_limit > 60) {
                newErrors.geo_cap = 'Must be between 20% and 60%';
            } else if (hardCaps.geographic_concentration_limit < 30) {
                newWarnings.geo_cap = 'Warning: Very restrictive limit may constrain growth';
            }

            // Sector limits: 30-70%
            if (hardCaps.sector_concentration_limit < 30 || hardCaps.sector_concentration_limit > 70) {
                newErrors.sector_cap = 'Must be between 30% and 70%';
            } else if (hardCaps.sector_concentration_limit < 40) {
                newWarnings.sector_cap = 'Warning: Very restrictive limit may constrain growth';
            }
        }

        setErrors(newErrors);
        setWarnings(newWarnings);
    }, [kpiData, hardCaps, isCustomizing, isAdjustingLimits]);

    const handleKpiUpdate = (id, field, value) => {
        // We preserve the Raw String representation to allow decimal points like "8." to be typed smoothly
        setKpiData(prev => prev.map(kpi => kpi.id === id ? { ...kpi, [field]: value } : kpi));
    };

    const handleCapUpdate = (field, value) => {
        setHardCaps(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (Object.keys(errors).length === 0) {
            updateFormData({
                monitored_kpis: kpiData,
                hard_caps: hardCaps,
                used_defaults: !isCustomizing && !isAdjustingLimits
            });
            navigate('/onboarding/fibra-exec/step-3');
        }
    };

    const isValid = Object.keys(errors).length === 0;

    return (
        <OnboardingLayout currentStep={2} totalSteps={4} stepTitles={FIBRA_EXEC_STEPS}>
            <div className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-2">Essential KPIs</h2>
                <p className="text-slate-400 text-sm mb-6">We've pre-selected industry-standard KPIs and thresholds based on your role as {formData.executive_role || 'Executive'}.</p>

                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => { setIsCustomizing(false); setKpiData(suggestedKPIs.map(kpi => ({ ...kpi }))); }}
                        className={`btn-primary flex-1 ${!isCustomizing ? 'ring-2 ring-white' : 'bg-white/5 border border-border-dark hover:bg-white/10 text-white'}`}
                    >
                        Use Recommended Defaults
                    </button>
                    <button
                        onClick={() => setIsCustomizing(true)}
                        className={`btn-primary flex-1 ${isCustomizing ? 'ring-2 ring-white' : 'bg-white/5 border border-border-dark hover:bg-white/10 text-white'}`}
                    >
                        Customize Thresholds
                    </button>
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline mb-4">Your Monitored KPIs</h3>
                        <div className="space-y-4">
                            {kpiData.map(kpi => {
                                const Icon = kpi.icon || Target;
                                return (
                                    <div key={kpi.id} className={`p-4 rounded-lg border ${errors[kpi.id] ? 'border-red-500/50 bg-red-500/5' : 'border-border-dark bg-white/5'}`}>
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="p-2 bg-background-dark rounded-md"><Icon size={18} className="text-accent-baseline" /></div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-bold text-slate-200">{kpi.name}</h4>
                                                {errors[kpi.id] && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors[kpi.id]}</p>}
                                            </div>
                                        </div>

                                        {!isCustomizing ? (
                                            <div className="grid grid-cols-3 gap-2">
                                                <div className="bg-background-dark p-2 rounded text-center border-l-2 border-accent-baseline">
                                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Target</p>
                                                    <p className="text-sm font-bold text-white">{kpi.target}{kpi.unit}</p>
                                                </div>
                                                <div className="bg-background-dark p-2 rounded text-center border-l-2 border-amber-500">
                                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Yellow</p>
                                                    <p className="text-sm font-bold text-white">≤ {kpi.yellow}{kpi.unit}</p>
                                                </div>
                                                <div className="bg-background-dark p-2 rounded text-center border-l-2 border-red-500">
                                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Red</p>
                                                    <p className="text-sm font-bold text-white">≤ {kpi.red}{kpi.unit}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-3 gap-4">
                                                <div>
                                                    <label className="text-xs font-semibold text-slate-500 block mb-1">Target</label>
                                                    <div className="relative">
                                                        <input type="number" step="0.1" className="onboarding-input py-2" value={kpi.target} onChange={(e) => handleKpiUpdate(kpi.id, 'target', e.target.value)} />
                                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{kpi.unit}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="text-xs font-semibold text-slate-500 block mb-1">Yellow Alert</label>
                                                    <div className="relative">
                                                        <input type="number" step="0.1" className="onboarding-input py-2" value={kpi.yellow} onChange={(e) => handleKpiUpdate(kpi.id, 'yellow', e.target.value)} />
                                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{kpi.unit}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="text-xs font-semibold text-slate-500 block mb-1">Red Alert</label>
                                                    <div className="relative">
                                                        <input type="number" step="0.1" className="onboarding-input py-2" value={kpi.red} onChange={(e) => handleKpiUpdate(kpi.id, 'red', e.target.value)} />
                                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{kpi.unit}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="pt-6 border-t border-border-dark">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xs uppercase tracking-widest font-bold text-accent-baseline">Regulatory Limits (CNBV Defaults Applied)</h3>
                            <button onClick={() => {
                                setIsAdjustingLimits(!isAdjustingLimits);
                                if (isAdjustingLimits) setHardCaps({ ...REGULATORY_DEFAULTS });
                            }} className="text-xs text-accent-baseline hover:underline font-bold transition-all">
                                {isAdjustingLimits ? 'Discard Changes' : 'Adjust Limits'}
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-3 bg-white/5 rounded-lg border border-border-dark">
                                <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-1">Max Leverage</label>
                                {!isAdjustingLimits ? (
                                    <p className="text-lg font-bold text-white">{hardCaps.max_leverage_ratio}%</p>
                                ) : (
                                    <>
                                        <input type="number" className="onboarding-input py-1 px-2 text-sm mt-1" value={hardCaps.max_leverage_ratio} onChange={(e) => handleCapUpdate('max_leverage_ratio', e.target.value)} />
                                        {errors.leverage_cap ? <p className="text-[10px] text-red-500 mt-1">{errors.leverage_cap}</p> :
                                            warnings.leverage_cap ? <p className="text-[10px] text-amber-500 mt-1">{warnings.leverage_cap}</p> : null}
                                    </>
                                )}
                            </div>
                            <div className="p-3 bg-white/5 rounded-lg border border-border-dark">
                                <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-1">Geographic Limit</label>
                                {!isAdjustingLimits ? (
                                    <p className="text-lg font-bold text-white">{hardCaps.geographic_concentration_limit}%</p>
                                ) : (
                                    <>
                                        <input type="number" className="onboarding-input py-1 px-2 text-sm mt-1" value={hardCaps.geographic_concentration_limit} onChange={(e) => handleCapUpdate('geographic_concentration_limit', e.target.value)} />
                                        {errors.geo_cap ? <p className="text-[10px] text-red-500 mt-1">{errors.geo_cap}</p> :
                                            warnings.geo_cap ? <p className="text-[10px] text-amber-500 mt-1">{warnings.geo_cap}</p> : null}
                                    </>
                                )}
                            </div>
                            <div className="p-3 bg-white/5 rounded-lg border border-border-dark">
                                <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-1">Sector Limit</label>
                                {!isAdjustingLimits ? (
                                    <p className="text-lg font-bold text-white">{hardCaps.sector_concentration_limit}%</p>
                                ) : (
                                    <>
                                        <input type="number" className="onboarding-input py-1 px-2 text-sm mt-1" value={hardCaps.sector_concentration_limit} onChange={(e) => handleCapUpdate('sector_concentration_limit', e.target.value)} />
                                        {errors.sector_cap ? <p className="text-[10px] text-red-500 mt-1">{errors.sector_cap}</p> :
                                            warnings.sector_cap ? <p className="text-[10px] text-amber-500 mt-1">{warnings.sector_cap}</p> : null}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {Object.keys(errors).length > 0 && (
                    <div className="mt-8 bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                        <h4 className="text-xs font-bold text-red-400 mb-1 flex items-center gap-2">
                            <AlertCircle size={14} /> Please fix {Object.keys(errors).length} error(s) before proceeding
                        </h4>
                    </div>
                )}

                <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-xs font-bold text-slate-300 mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">info</span>
                        Why We Ask This
                    </h4>
                    <p className="text-xs text-slate-400">These KPIs dictate your main dashboard widgets. If a KPI crosses into the Yellow or Red thresholds, an immediate alert is generated based on the urgency preferences you configured in the previous step.</p>
                </div>

                <div className="flex justify-between mt-6 pt-6 border-t border-border-dark">
                    <button className="btn-secondary flex items-center gap-2" onClick={() => navigate('/onboarding/fibra-exec/step-1')}>
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Back
                    </button>
                    <button className="btn-primary flex items-center gap-2" onClick={handleNext} disabled={!isValid}>
                        Next: Governance Quick-Config
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                </div>
            </div>
        </OnboardingLayout>
    );
};

export default Screen2;
