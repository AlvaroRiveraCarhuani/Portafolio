import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

function Navbar() {
    const { language, toggleLanguage, data } = useLanguage();
    const { navItems } = data;
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        setMenuOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="navbar-logo" onClick={() => scrollTo('hero')}>
                    <span className="logo-tilde">~</span>
                    <span className="logo-at">@</span>alvaro_rivera
                </div>

                <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <a onClick={() => scrollTo(item.to)}>{item.label}</a>
                        </li>
                    ))}
                </ul>

                <div className="navbar-actions">
                    <button
                        className="lang-toggle-btn"
                        onClick={toggleLanguage}
                        title={language === 'es' ? 'Switch to English' : 'Cambiar a Español'}
                        aria-label="Toggle language"
                    >
                        <span className={`lang-option ${language === 'es' ? 'active' : ''}`}>ES</span>
                        <span className="lang-separator">/</span>
                        <span className={`lang-option ${language === 'en' ? 'active' : ''}`}>EN</span>
                    </button>

                    <div
                        className={`hamburger ${menuOpen ? 'open' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
