"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { targetDate } from "../Components/timer/Index";

type RegistrationContextType = {
  open: boolean;
  setOpen: (v: boolean) => void;
};

const RegistrationContext = createContext<RegistrationContextType>({
  open: true,
  setOpen: () => {},
});

export const RegistrationProvider = ({ children }: { children: ReactNode }) => {
  // Compute initial value inline so there's no "open" flash after the deadline
  const [open, setOpen] = useState(() => new Date() < targetDate);

  useEffect(() => {
    // If already closed, nothing to do
    if (!open) return;

    // Set a timer to close registration exactly when the deadline hits
    const msUntilClose = targetDate.getTime() - Date.now();
    if (msUntilClose <= 0) {
      setOpen(false);
      return;
    }

    const timeout = setTimeout(() => setOpen(false), msUntilClose);
    return () => clearTimeout(timeout);
  }, [open]);

  return (
    <RegistrationContext.Provider value={{ open, setOpen }}>
      {children}
    </RegistrationContext.Provider>
  );
};

export const useRegistration = () => useContext(RegistrationContext);
