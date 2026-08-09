"use client";

import { createContext, useContext, useMemo, useState } from "react";

const TechFocusContext = createContext(null);

export function TechFocusProvider({ children }) {
  const [activeTech, setActiveTech] = useState(null);
  const value = useMemo(() => ({ activeTech, setActiveTech }), [activeTech]);

  return (
    <TechFocusContext.Provider value={value}>
      {children}
    </TechFocusContext.Provider>
  );
}

export function useTechFocus() {
  const context = useContext(TechFocusContext);
  if (!context) throw new Error("useTechFocus must be used within TechFocusProvider");
  return context;
}
