import { useState, useEffect } from 'react';
import './Navbar.css';

const navItems = [
    { label: 'inicio', to: 'hero' },
    { label: 'sobre_mi', to: 'about' },
    { label: 'skills', to: 'skills' },
    { label: 'proyectos', to: 'projects' },
    { label: 'contacto', to: 'contact' },
];

function Navbar() {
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

                <div
                    className={`hamburger ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <a onClick={() => scrollTo(item.to)}>{item.label}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
