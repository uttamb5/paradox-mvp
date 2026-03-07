import React, { createContext, useContext, useState, useEffect } from 'react';

const OnboardingContext = createContext();

export const OnboardingProvider = ({ children }) => {
    const [formData, setFormData] = useState(() => {
        const saved = localStorage.getItem('paradox_onboarding_data');
        const defaultValues = {
            // Fibra Executive Defaults
            portfolio_diversification: 50,
            threshold_sensitivity: 2.5,
            debt_equity_ratio: 40,
            liquidity_buffer: 5,
            internal_audit_cadence: 'QUARTERLY',
            report_recipients: [{ type: '', emails: '' }],
            monitored_kpis: [],
            team_roles: [],

            // Regulator Defaults
            oversight_mandates: [],
            monitored_risk_indicators: [],
            investigation_triggers: [],
            enforcement_actions: [],
            notification_channels: [],
            evidence_retention_period: 5,
            systemic_ltv_cap: 65,
            sector_buffer: 10,
            systemic_alert_threshold: 2.5,
            audit_log_verbosity: 'STANDARD'
        };
        const parsed = saved ? JSON.parse(saved) : {};
        return { ...defaultValues, ...parsed };
    });

    const [lastSaved, setLastSaved] = useState(null);
    const [saveStatus, setSaveStatus] = useState('SAVED'); // 'SAVING', 'SAVED', 'ERROR'

    useEffect(() => {
        // Auto-save logic
        const timer = setTimeout(() => {
            localStorage.setItem('paradox_onboarding_data', JSON.stringify(formData));
            setLastSaved(new Date());
            setSaveStatus('SAVED');
        }, 1000);

        return () => clearTimeout(timer);
    }, [formData]);

    const updateFormData = (newData) => {
        setSaveStatus('SAVING');
        setFormData(prev => ({ ...prev, ...newData }));
    };

    return (
        <OnboardingContext.Provider value={{ formData, updateFormData, lastSaved, saveStatus }}>
            {children}
        </OnboardingContext.Provider>
    );
};

export const useOnboarding = () => useContext(OnboardingContext);
