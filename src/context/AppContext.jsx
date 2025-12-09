import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const defaultTheme = {
    mode: 'light', // light, dark
    colors: {
        primary: '#0056b3',
        secondary: '#0f172a',
        accent: '#00bcd4',
        bg: '#f8fafc',
        surface: '#ffffff',
        text: '#334155',
    },
    fonts: {
        heading: 'Inter, sans-serif',
        body: 'Inter, sans-serif',
    }
};

const defaultContent = {
    home: {
        hero: {
            title: 'Global Electronics & CCTV Solutions',
            subtitle: 'Sales, Installation, & 24/7 Support Worldwide',
            ctaText: 'Get a Quote',
            image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop'
        },
        services: [
            { id: 1, title: 'Intl. CCTV Sales', icon: 'Globe', desc: 'Top brands shipped globally.', image: '/images/service-sales.png' },
            { id: 2, title: 'Prof. Installation', icon: 'Wrench', desc: 'Certified expert teams.', image: '/images/service-fs-install.png' },
            { id: 3, title: 'Remote Maintenance', icon: 'Wifi', desc: '24/7 system monitoring.', image: '/images/service-maint.png' },
            { id: 4, title: 'Custom Security', icon: 'Shield', desc: 'Tailored enterprise solutions.', image: '/images/service-security.png' }
        ],
        stats: [
            { label: 'Countries', value: '50+' },
            { label: 'Installations', value: '10k+' },
            { label: 'Support', value: '24/7' }
        ]
    },
    about: {
        mission: 'To provide world-class electronic security solutions.',
        history: 'Founded in 2010, Vijay Electronics has grown from a local shop to a global player.',
        team: [
            { name: 'Vijay Kumar', role: 'CEO', image: '/images/owner.png' },
            { name: 'Sarah Lee', role: 'CTO', image: 'https://images.unsplash.com/photo-1573496359-136d9420f9d1?auto=format&fit=crop&q=80&w=200' }
        ]
    },
    contact: {
        email: 'support@vijayelectronics.com',
        phone: '+91 80900 90051',
        address: '123 Tech Park, Unnao, India'
    }
};

export const AppProvider = ({ children }) => {
    // Load from local storage or use defaults
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('ve_theme');
        return saved ? JSON.parse(saved) : defaultTheme;
    });

    const [content, setContent] = useState(() => {
        const saved = localStorage.getItem('ve_content_v1');
        return saved ? JSON.parse(saved) : defaultContent;
    });

    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem('ve_products');
        return saved ? JSON.parse(saved) : [
            { id: 1, name: '4K Dome Camera Kit', price: '$299', category: 'CCTV', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=500' },
            { id: 2, name: 'AI-Powered NVR', price: '$599', category: 'Recording', image: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&q=80&w=500' },
            { id: 3, name: 'PTZ Outdoor Cam', price: '$450', category: 'CCTV', image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=500' }
        ];
    });

    // Effect to apply theme variables
    useEffect(() => {
        const root = document.documentElement;

        // Apply colors
        Object.entries(theme.colors).forEach(([key, value]) => {
            root.style.setProperty(`--color-${key}`, value);
        });

        // Apply fonts (simulate by setting string, real implementation would require loading fonts)
        root.style.setProperty('--font-heading', theme.fonts.heading);
        root.style.setProperty('--font-body', theme.fonts.body);

        // Apply Mode Class
        if (theme.mode === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }

        localStorage.setItem('ve_theme', JSON.stringify(theme));
    }, [theme]);

    // Persist Data
    useEffect(() => {
        localStorage.setItem('ve_content_v1', JSON.stringify(content));
    }, [content]);

    useEffect(() => {
        localStorage.setItem('ve_products', JSON.stringify(products));
    }, [products]);

    const updateTheme = (newTheme) => {
        setTheme(prev => ({ ...prev, ...newTheme }));
    };

    const updateContent = (section, data) => {
        setContent(prev => ({
            ...prev,
            [section]: { ...prev[section], ...data }
        }));
    };

    return (
        <AppContext.Provider value={{
            theme, updateTheme,
            content, updateContent,
            products, setProducts
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
