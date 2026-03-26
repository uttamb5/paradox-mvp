// src/context/ScenarioContext.jsx
import React, { createContext, useContext, useState } from 'react';

const ScenarioContext = createContext(null);

export const ScenarioProvider = ({ children }) => {
  const [scenario, setScenario] = useState('baseline');
  const [hasRun, setHasRun] = useState(false);

  const triggerRun = () => {
    setHasRun(true);
  };

  const switchScenario = (s) => {
    setScenario(s);
    // Reset hasRun so the user must click Run again after switching
    setHasRun(false);
  };

  return (
    <ScenarioContext.Provider value={{ scenario, setScenario: switchScenario, hasRun, triggerRun }}>
      {children}
    </ScenarioContext.Provider>
  );
};

export const useScenario = () => {
  const ctx = useContext(ScenarioContext);
  if (!ctx) throw new Error('useScenario must be used within ScenarioProvider');
  return ctx;
};
