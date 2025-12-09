import React, { createContext, useContext, useState, useEffect } from 'react';

const AgentContext = createContext();

const defaultSettings = {
    welcomeMessage: "Welcome to Vijay Electronics, Unnao. How may I help you?",
    phoneNumber: "8090090051",
    businessHours: "9:00 AM - 8:00 PM",
    voice: {
        accent: "Indian English",
        languageMix: 30, // 30% Hindi
        gender: "Female",
        pitch: 5,
        speed: 1,
        emotion: "Friendly"
    },
    logs: [
        { id: 1, timestamp: '2025-12-09T09:30:00', duration: '1m 20s', number: '+91 98765 43210', intent: 'Inquiry', summary: 'Customer asked about CCTV prices.' },
        { id: 2, timestamp: '2025-12-09T10:15:00', duration: '2m 45s', number: '+91 87654 32109', intent: 'Support', summary: 'Reported issue with inverter battery.' },
    ]
};

export const AgentProvider = ({ children }) => {
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('ve_agent_settings');
        return saved ? JSON.parse(saved) : defaultSettings;
    });

    useEffect(() => {
        localStorage.setItem('ve_agent_settings', JSON.stringify(settings));
    }, [settings]);

    const updateSettings = (section, data) => {
        if (section === 'root') {
            setSettings(prev => ({ ...prev, ...data }));
        } else {
            setSettings(prev => ({
                ...prev,
                [section]: { ...prev[section], ...data }
            }));
        }
    };

    const addLog = (log) => {
        setSettings(prev => ({
            ...prev,
            logs: [log, ...prev.logs]
        }));
    }

    return (
        <AgentContext.Provider value={{ settings, updateSettings, addLog }}>
            {children}
        </AgentContext.Provider>
    );
};

export const useAgent = () => useContext(AgentContext);
