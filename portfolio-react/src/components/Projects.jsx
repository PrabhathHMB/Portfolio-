import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiLayers, FiPlay, FiChevronLeft, FiChevronRight, FiCheck, FiBriefcase } from 'react-icons/fi';
import '../styles/project.css';

const Projects = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const carRentalImages = [
        "/assets/car_rental/login.png",
        "/assets/car_rental/main.png",
        "/assets/car_rental/manage_cars.png",
        "/assets/car_rental/manage_customers.png",
        "/assets/car_rental/summary.png"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % carRentalImages.length);
        }, 3500);
        return () => clearInterval(interval);
    }, [carRentalImages.length]);

    const nextSlide = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % carRentalImages.length);
    };

    const prevSlide = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + carRentalImages.length) % carRentalImages.length);
    };

    const projectsData = [
        {
            id: 'ecommerce-react-spring',
            title: 'Full-Stack E-Commerce System',
            category: 'fullstack',
            type: 'Web Application',
            mediaType: 'video',
            mediaSrc: '/assets/fullstack.mov',
            tags: ['Spring Boot', 'React', 'MongoDB', 'Payment Gateway'],
            description: 'Developed a full-stack e-commerce management system with an administrative dashboard and inventory management functionality.',
            features: [
                'Online checkout integration and transaction processing',
                'Administrative inventory management and revenue tracking',
                'Role-based access control and dynamic product catalogs'
            ],
            githubUrl: 'https://github.com/PrabhathHMB/Ecommerce.git',
            featured: true
        },
        {
            id: 'car-rental-desktop',
            title: 'TravelPro – Car Rental Management System',
            category: 'desktop',
            type: 'Desktop Enterprise Software',
            mediaType: 'slideshow',
            tags: ['C#', '.NET', 'SQL Server', 'Desktop App'],
            description: 'Developed a car rental management application with database management, automated calculations, reporting, and data visualization.',
            features: [
                'Automated rental agreement calculations and rates',
                'Vehicle fleet status and customer record management',
                'Data visualization charts for revenue analysis'
            ],
            githubUrl: 'https://github.com/dumithmifernando/Car_Rental_System.git',
            featured: true
        },
        {
            id: 'cosmetic-ecommerce',
            title: 'Cosmetic E-Commerce Web Application',
            category: 'web',
            type: 'Full-Stack Web App',
            mediaType: 'video',
            mediaSrc: '/assets/Cosmetic-Demo-1.mov',
            tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
            description: 'Developed an e-commerce application with relational database design, product categorization, and stock-level management.',
            features: [
                'Dynamic keyword filtering and instant cart sessions',
                'Relational MySQL schema for inventory administration',
                'Responsive design with Bootstrap & vanilla JavaScript'
            ],
            githubUrl: 'https://github.com/PrabhathHMB/cosmeticEcommerce.git',
            featured: true
        },
        {
            id: 'supermarket-system',
            title: 'Supermarket Management System',
            category: 'oop',
            type: 'Java Application',
            mediaType: 'video',
            mediaSrc: '/assets/opp.mov',
            tags: ['Java', 'OOP', 'Data Structures'],
            description: 'Developed an object-oriented management system supporting inventory control and operational workflows.',
            features: [
                'Real-time billing and receipt processing',
                'Clean object-oriented architecture and file handling'
            ],
            githubUrl: 'https://github.com/PrabhathHMB/SuperMarketManagement.git',
            featured: false
        }
    ];

    const categories = [
        { id: 'all', label: 'All Projects' },
        { id: 'fullstack', label: 'Full-Stack' },
        { id: 'web', label: 'Web Applications' },
        { id: 'desktop', label: 'Desktop (.NET)' },
        { id: 'oop', label: 'Java & OOP' },
    ];

    const filteredProjects = selectedCategory === 'all'
        ? projectsData
        : projectsData.filter(p => p.category === selectedCategory);

    return (
        <section id="projects" className="projects-section">
            <div className="section-container">
                {/* Header */}
                <div className="section-header">
                    <span className="section-tag">Portfolio &amp; Work</span>
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        A showcase of full-stack web applications, enterprise desktop solutions, and object-oriented systems I have architected and engineered.
                    </p>
                </div>

                {/* Filter Categories */}
                <div className="projects-filter-bar">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <motion.div layout className="projects-cards-grid">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                className="project-card glass-card"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                            >
                                {/* Media Container */}
                                <div className="project-media-container">
                                    {project.mediaType === 'video' ? (
                                        <div className="video-wrapper">
                                            <video
                                                controls
                                                preload="metadata"
                                                className="project-video-player"
                                            >
                                                <source src={project.mediaSrc} type="video/mp4" />
                                                <source src={project.mediaSrc} type="video/quicktime" />
                                                Your browser does not support the video tag.
                                            </video>
                                        </div>
                                    ) : project.mediaType === 'slideshow' ? (
                                        <div className="slideshow-wrapper">
                                            <img
                                                src={carRentalImages[currentImageIndex]}
                                                alt={`Slide ${currentImageIndex + 1}`}
                                                className="slideshow-image"
                                            />
                                            <div className="slideshow-controls">
                                                <button
                                                    type="button"
                                                    onClick={prevSlide}
                                                    className="slide-btn prev"
                                                    aria-label="Previous Slide"
                                                >
                                                    <FiChevronLeft />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={nextSlide}
                                                    className="slide-btn next"
                                                    aria-label="Next Slide"
                                                >
                                                    <FiChevronRight />
                                                </button>
                                            </div>
                                            <div className="slideshow-indicators">
                                                {carRentalImages.map((_, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`indicator-dot ${currentImageIndex === idx ? 'active' : ''}`}
                                                        onClick={() => setCurrentImageIndex(idx)}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="industry-placeholder-box" style={{
                                            padding: '2.5rem 1.5rem',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(6,182,212,0.1))',
                                            borderRadius: '12px',
                                            border: '1px border var(--border-color)',
                                            textAlign: 'center'
                                        }}>
                                            <FiBriefcase size={36} style={{ color: 'var(--primary)', marginBottom: '0.75rem' }} />
                                            <span style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '1.05rem' }}>Mobios Industry Software</span>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Production Enterprise Solution</span>
                                        </div>
                                    )}
                                    <span className="project-type-badge">{project.type}</span>
                                </div>

                                {/* Content Details */}
                                <div className="project-body">
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-desc">{project.description}</p>

                                    {/* Features list */}
                                    <div className="project-features-list">
                                        {project.features.map((feat, fIdx) => (
                                            <div key={fIdx} className="feature-item">
                                                <FiCheck className="feature-check" />
                                                <span>{feat}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Tech Tags */}
                                    <div className="project-tech-tags">
                                        {project.tags.map((tag, tIdx) => (
                                            <span key={tIdx} className="tech-badge">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Card Footer Actions */}
                                    {project.githubUrl && (
                                        <div className="project-card-footer">
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-secondary project-action-btn"
                                            >
                                                <FiGithub />
                                                <span>Source Code</span>
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
