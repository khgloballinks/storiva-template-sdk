import { createContext, useContext } from "react";

export const RuntimeContext = createContext(null);

export function RuntimeProvider({ value, children }) {
    return (
        <RuntimeContext.Provider value={value}>
            {children}
        </RuntimeContext.Provider>
    );
}

export function useRuntime() {
    const ctx = useContext(RuntimeContext);
    if (!ctx) {
        throw new Error("useRuntime must be used within a RuntimeProvider");
    }
    return ctx;
}