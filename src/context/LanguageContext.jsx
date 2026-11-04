import { createContext, useContext, useState, useEffect } from 'react';
import { getPortfolioData } from '../data/portfolioData';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(() => {
        const saved = localStorage.getItem('alvaro_portfolio_lang');
        return saved === 'en' || saved === 'es' ? saved : 'es';
    });

    const setLanguage = (lang) => {
        if (lang === 'es' || lang === 'en') {
            setLanguageState(lang);
            localStorage.setItem('alvaro_portfolio_lang', lang);
        }
    };

    const toggleLanguage = () => {
        const next = language === 'es' ? 'en' : 'es';
        setLanguage(next);
    };

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const data = getPortfolioData(language);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, data }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
