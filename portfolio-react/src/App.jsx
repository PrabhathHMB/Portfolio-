import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

// Global Styles
import './index.css';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import About from './components/About';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('portfolio-theme') || 'light';
    });
    const [scrollProgress, setScrollProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (totalHeight > 0) {
                const currentProgress = (window.scrollY / totalHeight) * 100;
                setScrollProgress(currentProgress);
            }
            if (window.scrollY > 350) {
                setShowBackToTop(true);
            } else {
                setShowBackToTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="App">
            {/* Top Scroll Progress Indicator */}
            <div className="scroll-progress-container">
                <div
                    className="scroll-progress-bar"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>

            {/* Ambient Background Gradient Orbs */}
            <div className="bg-ambient-orb orb-1" />
            <div className="bg-ambient-orb orb-2" />
            <div className="bg-ambient-orb orb-3" />

            {/* Main Application Sections */}
            <Header theme={theme} toggleTheme={toggleTheme} />
            <main>
                <Hero />
                <Intro />
                <About />
                <Projects />
                <Blog />
                <Contact />
            </main>
            <Footer />

            {/* Floating Back to Top Button */}
            <AnimatePresence>
                {showBackToTop && (
                    <motion.button
                        type="button"
                        className="back-to-top-btn"
                        onClick={scrollToTop}
                        aria-label="Scroll to top"
                        initial={{ opacity: 0, scale: 0.6, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.6, y: 20 }}
                        transition={{ duration: 0.25 }}
                    >
                        <FiArrowUp size={20} />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
