import React from 'react';
import { useOnboarding } from '../../context/OnboardingContext';
import { CloudUpload, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const AutoSaveIndicator = () => {
    const { saveStatus, lastSaved } = useOnboarding();

    return (
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            {saveStatus === 'SAVING' && (
                <>
                    <Loader2 className="size-3 animate-spin text-accent-baseline" />
                    <span>Saving...</span>
                </>
            )}
            {saveStatus === 'SAVED' && (
                <>
                    <CheckCircle className="size-3 text-accent-accel" />
                    <span>Saved {lastSaved && `at ${lastSaved.toLocaleTimeString()}`}</span>
                </>
            )}
            {saveStatus === 'ERROR' && (
                <>
                    <AlertCircle className="size-3 text-rose-500" />
                    <span className="text-rose-500">Error saving</span>
                </>
            )}
        </div>
    );
};

export default AutoSaveIndicator;
