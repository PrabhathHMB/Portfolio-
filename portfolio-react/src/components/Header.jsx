import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX, FiArrowUpRight, FiCode } from 'react-icons/fi';
import '../styles/header.css';

const Header = ({ theme, toggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    const navLinks = [
        { name: 'Home', href: '#hero' },
        { name: 'Services', href: '#intro' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Insights', href: '#blog' },
        { name: 'Contact', href: '#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 40) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            // Detect current section
            const sections = ['hero', 'intro', 'about', 'projects', 'blog', 'contact'];
            const scrollPosition = window.scrollY + 200;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
            <nav className="navbar-container">
                {/* Brand Logo */}
                <a href="#hero" className="brand-logo" onClick={handleLinkClick}>
                    <span className="logo-badge">
                        <FiCode />
                    </span>
                    <span className="logo-text">
                        Bhanuka<span className="gradient-text">.dev</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <ul className="desktop-menu">
                    {navLinks.map((link) => {
                        const sectionId = link.href.replace('#', '');
                        const isActive = activeSection === sectionId;
                        return (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={`nav-item ${isActive ? 'active' : ''}`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activePill"
                                            className="nav-active-indicator"
                                            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                {/* Header Actions: Theme Switcher & Contact Button */}
                <div className="header-actions">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="theme-toggle-btn"
                        aria-label="Toggle theme"
                        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    >
                        <motion.div
                            key={theme}
                            initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                            animate={{ rotate: 0, scale: 1, opacity: 1 }}
                            exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >
                            {theme === 'dark' ? <FiSun className="theme-icon sun" /> : <FiMoon className="theme-icon moon" />}
                        </motion.div>
                    </button>

                    <a href="#contact" className="btn btn-primary nav-contact-btn">
                        <span>Get In Touch</span>
                        <FiArrowUpRight />
                    </a>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        className="mobile-menu-trigger"
                        onClick={toggleMenu}
                        aria-label="Toggle navigation menu"
                    >
                        {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        className="mobile-drawer"
                        initial={{ opacity: 0, y: -20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                        <ul className="mobile-nav-list">
                            {navLinks.map((link, index) => (
                                <motion.li
                                    key={link.name}
                                    initial={{ opacity: 0, x: -15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={handleLinkClick}
                                        className={`mobile-nav-link ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
                                    >
                                        {link.name}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>

                        <div className="mobile-drawer-footer">
                            <a
                                href="#contact"
                                onClick={handleLinkClick}
                                className="btn btn-primary"
                                style={{ width: '100%' }}
                            >
                                <span>Let's Talk</span>
                                <FiArrowUpRight />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
