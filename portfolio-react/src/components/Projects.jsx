import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiGithub, FiChevronLeft, FiChevronRight, FiCheck,
    FiBriefcase, FiServer, FiBookOpen, FiLayers, FiX, FiClock, FiInfo
} from 'react-icons/fi';
import '../styles/project.css';

const Projects = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [selectedProject, setSelectedProject] = useState(null);

    const carRentalImages = [
        '/assets/car_rental/login.png',
        '/assets/car_rental/main.png',
        '/assets/car_rental/manage_cars.png',
        '/assets/car_rental/manage_customers.png',
        '/assets/car_rental/summary.png'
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

    const featuredProjects = [
        {
            id: 'common-module-auth',
            title: 'Common Module User & Auth Services',
            badge: 'Backend Microservices',
            highlightLabel: 'Key Backend Engineering Experience',
            statusType: 'professional',
            icon: <FiServer size={32} />,
            tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'RabbitMQ', 'JWT', 'JWKS', 'Docker', 'Jest', 'OpenAPI'],
            description: 'Developing microservice-based user management and authentication services.',
            architecture: 'Microservice architecture with NestJS, PostgreSQL migrations, RabbitMQ distributed lifecycle messaging, MinIO object storage, and OpenAPI.',
            features: [
                'User management REST APIs & advanced user search (pagination, filtering, sorting, field selection)',
                'JWT authentication/authorization, JWKS-based token verification, and token denylist/logout',
                'Account deactivation, reactivation, and deletion with distributed RabbitMQ workflows',
                'Profile completion API for social OAuth (Google, Apple, Facebook) & secure profile-picture upload via MinIO',
                'PostgreSQL database migrations and automated unit and integration testing'
            ],
            allDetails: [
                'User management REST APIs.',
                'Advanced user search with pagination, filtering, sorting, and field selection.',
                'JWT authentication and authorization.',
                'JWKS-based token verification.',
                'Token denylist and logout functionality.',
                'Account deactivation, reactivation, and deletion.',
                'Distributed account lifecycle workflows using RabbitMQ.',
                'Profile completion API for social OAuth registrations.',
                'Google, Apple, and Facebook social authentication integration.',
                'Secure profile-picture upload using MinIO.',
                'PostgreSQL database migrations.',
                'Automated unit and integration testing.'
            ]
        },
        {
            id: 'medica-healthcare',
            title: 'Medica Healthcare Platform',
            badge: 'Professional Full-Stack Development',
            statusType: 'professional',
            icon: <FiBriefcase size={32} />,
            tags: ['React', 'Node.js', 'REST APIs', 'Microsoft SQL Server', 'Stored Procedures', 'JWT', 'Postman'],
            description: 'Contributing to a healthcare management platform.',
            features: [
                'Appointment, consultation, prescription, investigation, billing, and patient management workflows',
                'API integration and frontend UI enhancements',
                'Database and stored procedure changes in Microsoft SQL Server',
                'Bug fixing and production maintenance'
            ],
            allDetails: [
                'Appointment management.',
                'Consultation workflows.',
                'Prescription management.',
                'Investigation workflows.',
                'Billing functionality.',
                'Patient management.',
                'API integration.',
                'Frontend UI enhancements.',
                'Database and stored procedure changes.',
                'Bug fixing and production maintenance.'
            ]
        },
        {
            id: 'btob-lk',
            title: 'BtoB.lk',
            badge: 'Full-Stack Web Development',
            statusType: 'professional',
            icon: <FiLayers size={32} />,
            tags: ['Full-Stack Web Development', 'APIs', 'UI Development'],
            description: 'Contributing to feature development, frontend improvements, API integration, debugging, and ongoing application maintenance.',
            features: [
                'Feature development and frontend improvements',
                'API integration and UI development',
                'Debugging and ongoing application maintenance'
            ],
            allDetails: [
                'Feature development.',
                'Frontend improvements and UI development.',
                'API integration.',
                'Debugging and ongoing application maintenance.'
            ]
        },
        {
            id: 'masterchef-sl',
            title: 'MasterChef Sri Lanka Official Website',
            badge: 'Web Development',
            statusType: 'professional',
            icon: <FiLayers size={32} />,
            tags: ['React', 'Web Development'],
            description: 'Contributing to frontend development, interface improvements, feature updates, debugging, and website maintenance.',
            features: [
                'Frontend development using React',
                'Interface improvements and feature updates',
                'Debugging and ongoing website maintenance'
            ],
            allDetails: [
                'Frontend development using React.',
                'Interface improvements and feature updates.',
                'Debugging and website maintenance.'
            ]
        }
    ];

    const lmsProject = {
        id: 'lms-platform',
        title: 'Learning Management System (LMS)',
        badge: 'IN PROGRESS',
        highlightLabel: 'Personal Project Under Development',
        statusType: 'in-progress',
        icon: <FiBookOpen size={32} />,
        tags: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Prisma ORM', 'MySQL 8', 'JWT Authentication', 'REST APIs'],
        description: 'Developing a modern Learning Management System designed to manage educational courses, students, teachers, learning materials, and academic activities through a centralized platform.',
        architecture: 'Separate frontend (lms-frontend) and backend (lms-backend) applications.',
        scopeNote: 'In Progress / Planned: Source repository is actively under development outside this portfolio workspace; the modules below represent planned and in-progress development areas.',
        features: [
            'In Progress: Secure JWT authentication & RBAC (Admin, Teacher, Student; admin-controlled account creation)',
            'In Progress: Admin, Teacher, and Student dashboards for courses, classes, and learning materials',
            'Planned / In Progress: Grade 6–11 Mathematics (Grades 6, 7, 8, 9, 10, 11, Demo Lessons)',
            'Planned / In Progress: A/L Science for Technology (2028 A/L Theory, 2029 A/L Theory, 2028 Revision)',
            'In Progress: Responsive educational dashboards with modern navigation and course selection'
        ],
        allDetails: [
            'Architecture: Separate frontend (lms-frontend) and backend (lms-backend) applications.',
            'Authentication & Authorization (In Progress): Secure authentication, RBAC (Admin, Teacher, Student), no independent student registration, admin-controlled student and teacher account creation.',
            'Admin Management (In Progress): Manage users, create and manage teacher and student accounts, manage educational courses and classes.',
            'Teacher Management (In Progress): Teacher dashboard, class and student management, educational content management.',
            'Student Management (In Progress): Student dashboard, access assigned classes and learning materials, student-focused learning experience.',
            'Learning Categories (Planned / In Progress): Grade 6–11 Mathematics (Grade 6, 7, 8, 9, 10, 11, Demo Lessons) and A/L SFT (2028 A/L Theory, 2029 A/L Theory, 2028 Revision).',
            'UI/UX (In Progress): Responsive dashboards, modern educational interface, user-friendly navigation, course and class selection, attractive educational layouts.'
        ]
    };

    const personalProjects = [
        {
            id: 'hotel-web-app',
            title: 'Official Hotel Web Application',
            category: 'fullstack',
            type: 'Full-Stack Web App',
            mediaType: 'placeholder',
            tags: ['Next.js', 'Express.js', 'MongoDB', 'Supabase', 'JWT'],
            description: 'Developed a full-stack hotel web application with online room booking, dynamic room management, gallery, dining and experiences, and a JWT-secured admin dashboard for managing bookings and resort content.',
            features: [
                'Online room booking & dynamic room management',
                'Gallery, dining, and experiences showcase',
                'JWT-secured admin dashboard for bookings and resort content'
            ]
        },
        {
            id: 'student-management-system',
            title: 'Student Management System',
            category: 'fullstack',
            type: 'Full-Stack Web App',
            mediaType: 'placeholder',
            tags: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'],
            description: 'A full-stack MERN application featuring student record management, fee tracking, attendance monitoring, and visual analytics dashboards.',
            features: [
                'Student record management & enrollment tracking',
                'Fee tracking and attendance monitoring',
                'Visual analytics dashboards powered by Redux Toolkit'
            ]
        },
        {
            id: 'ecommerce-react-spring',
            title: 'Full-Stack E-Commerce Management System',
            category: 'fullstack',
            type: 'Web Application',
            mediaType: 'video',
            mediaSrc: '/assets/fullstack.mov',
            tags: ['Spring Boot', 'React', 'MongoDB', 'Payment Gateway'],
            description: 'Developed a full-stack e-commerce management system with an administrative dashboard, inventory management, and payment gateway integration.',
            features: [
                'Online checkout and payment gateway integration',
                'Administrative inventory management and revenue tracking',
                'Role-based access control and dynamic product catalogs'
            ],
            githubUrl: 'https://github.com/PrabhathHMB/Ecommerce.git'
        },
        {
            id: 'car-rental-desktop',
            title: 'TravelPro – Car Rental Management System',
            category: 'desktop',
            type: 'Desktop Enterprise Software',
            mediaType: 'slideshow',
            tags: ['C#', '.NET', 'SQL Server'],
            description: 'Developed a car rental management application with SQL Server database management, automated calculations, reporting, and data visualization.',
            features: [
                'Automated rental agreement calculations and rates',
                'Vehicle fleet status and customer record management',
                'Data visualization charts for revenue analysis'
            ],
            githubUrl: 'https://github.com/dumithmifernando/Car_Rental_System.git'
        },
        {
            id: 'cosmetic-ecommerce',
            title: 'Cosmetic E-Commerce Web Application',
            category: 'web',
            type: 'Full-Stack Web App',
            mediaType: 'video',
            mediaSrc: '/assets/Cosmetic-Demo-1.mov',
            tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
            description: 'Developed an e-commerce application with relational MySQL database design, product categorization, and stock-level management.',
            features: [
                'Dynamic keyword filtering and instant cart sessions',
                'Relational MySQL schema for inventory administration',
                'Responsive design with PHP & vanilla JavaScript'
            ],
            githubUrl: 'https://github.com/PrabhathHMB/cosmeticEcommerce.git'
        },
        {
            id: 'supermarket-system',
            title: 'Supermarket Management System',
            category: 'oop',
            type: 'Java Application',
            mediaType: 'video',
            mediaSrc: '/assets/opp.mov',
            tags: ['Java', 'Object-Oriented Programming'],
            description: 'Developed an object-oriented management system supporting inventory control and operational workflows.',
            features: [
                'Real-time billing and receipt processing',
                'Clean object-oriented architecture and file handling'
            ],
            githubUrl: 'https://github.com/PrabhathHMB/SuperMarketManagement.git'
        }
    ];

    const categories = [
        { id: 'all', label: 'All Personal Projects' },
        { id: 'fullstack', label: 'Full-Stack' },
        { id: 'web', label: 'Web Applications' },
        { id: 'desktop', label: 'Desktop (.NET)' },
        { id: 'oop', label: 'Java & OOP' },
    ];

    const filteredPersonalProjects = selectedCategory === 'all'
        ? personalProjects
        : personalProjects.filter(p => p.category === selectedCategory);

    return (
        <section id="projects" className="projects-section">
            <div className="section-container">
                {/* Featured Professional & Flagship Projects Header */}
                <div className="section-header">
                    <span className="section-tag">Industry &amp; Flagship Work</span>
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        Production systems, backend microservices, and my active Learning Management System (LMS) engineering work.
                    </p>
                </div>

                {/* Featured Projects Grid */}
                <div className="featured-projects-grid">
                    {featuredProjects.map((project) => (
                        <motion.article
                            key={project.id}
                            className={`featured-project-card glass-card ${project.statusType === 'in-progress' ? 'lms-highlight-card' : ''} ${project.id === 'common-module-auth' ? 'backend-highlight-card' : ''}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="featured-card-top">
                                <div className="featured-icon-box">
                                    {project.icon}
                                </div>
                                <div className="featured-badges">
                                    <span className={`project-status-badge ${project.statusType === 'in-progress' ? 'badge-in-progress' : 'badge-professional'}`}>
                                        {project.statusType === 'in-progress' && <FiClock size={12} />}
                                        <span>{project.badge}</span>
                                    </span>
                                    {project.highlightLabel && (
                                        <span className="project-highlight-pill">
                                            {project.highlightLabel}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.description}</p>

                            {project.architecture && (
                                <p className="project-arch-note">
                                    <strong>Architecture:</strong> {project.architecture}
                                </p>
                            )}

                            <div className="project-features-list">
                                {project.features.map((feat, fIdx) => (
                                    <div key={fIdx} className="feature-item">
                                        <FiCheck className="feature-check" />
                                        <span>{feat}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="project-tech-tags">
                                {project.tags.map((tag, tIdx) => (
                                    <span key={tIdx} className="tech-badge">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="project-card-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary project-action-btn"
                                    onClick={() => setSelectedProject(project)}
                                >
                                    <FiInfo />
                                    <span>View Project Details</span>
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Personal Projects Subsection */}
                <div className="personal-projects-header">
                    <span className="section-tag">Personal Engineering Work</span>
                    <h3 className="personal-projects-title">
                        Personal <span className="gradient-text">Projects</span>
                    </h3>
                    <p className="section-subtitle">
                        My active Learning Management System (LMS) under development alongside full-stack web applications, desktop software, and object-oriented systems.
                    </p>
                </div>

                {/* Prominent LMS In-Progress Card */}
                <motion.article
                    className="featured-project-card glass-card lms-highlight-card"
                    style={{ marginBottom: '2.75rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="featured-card-top">
                        <div className="featured-icon-box">
                            {lmsProject.icon}
                        </div>
                        <div className="featured-badges">
                            <span className="project-status-badge badge-in-progress">
                                <FiClock size={12} />
                                <span>{lmsProject.badge}</span>
                            </span>
                            <span className="project-highlight-pill">
                                {lmsProject.highlightLabel}
                            </span>
                        </div>
                    </div>

                    <h3 className="project-title">{lmsProject.title}</h3>
                    <p className="project-desc">{lmsProject.description}</p>
                    <p className="project-arch-note">
                        <strong>Architecture:</strong> {lmsProject.architecture}
                    </p>

                    <div className="project-features-list">
                        {lmsProject.features.map((feat, fIdx) => (
                            <div key={fIdx} className="feature-item">
                                <FiCheck className="feature-check" />
                                <span>{feat}</span>
                            </div>
                        ))}
                    </div>

                    <div className="project-tech-tags">
                        {lmsProject.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="tech-badge">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="project-card-footer">
                        <button
                            type="button"
                            className="btn btn-secondary project-action-btn"
                            onClick={() => setSelectedProject(lmsProject)}
                        >
                            <FiInfo />
                            <span>View LMS Architecture &amp; Scope</span>
                        </button>
                    </div>
                </motion.article>

                {/* Filter Categories */}
                <div className="projects-filter-bar">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Personal Projects Grid */}
                <motion.div layout className="projects-cards-grid">
                    <AnimatePresence>
                        {filteredPersonalProjects.map((project) => (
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
                                                alt={`TravelPro Car Rental screen ${currentImageIndex + 1}`}
                                                className="slideshow-image"
                                                loading="lazy"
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
                                        <div className="industry-placeholder-box">
                                            <FiLayers size={34} className="placeholder-icon" />
                                            <span className="placeholder-title">{project.title}</span>
                                            <span className="placeholder-sub">{project.type}</span>
                                        </div>
                                    )}
                                    <span className="project-type-badge">{project.type}</span>
                                </div>

                                {/* Content Details */}
                                <div className="project-body">
                                    <h4 className="project-title">{project.title}</h4>
                                    <p className="project-desc">{project.description}</p>

                                    <div className="project-features-list">
                                        {project.features.map((feat, fIdx) => (
                                            <div key={fIdx} className="feature-item">
                                                <FiCheck className="feature-check" />
                                                <span>{feat}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="project-tech-tags">
                                        {project.tags.map((tag, tIdx) => (
                                            <span key={tIdx} className="tech-badge">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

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

            {/* Project Detail Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
                        <motion.div
                            className="article-modal glass-card project-detail-modal"
                            initial={{ opacity: 0, scale: 0.92, y: 24 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 24 }}
                            onClick={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
                        >
                            <button
                                type="button"
                                className="modal-close-btn"
                                onClick={() => setSelectedProject(null)}
                                aria-label="Close project details"
                            >
                                <FiX size={20} />
                            </button>

                            <div className="modal-content-body">
                                <div className="featured-badges" style={{ marginBottom: '0.85rem' }}>
                                    <span className={`project-status-badge ${selectedProject.statusType === 'in-progress' ? 'badge-in-progress' : 'badge-professional'}`}>
                                        {selectedProject.statusType === 'in-progress' && <FiClock size={12} />}
                                        <span>{selectedProject.badge}</span>
                                    </span>
                                    {selectedProject.highlightLabel && (
                                        <span className="project-highlight-pill">
                                            {selectedProject.highlightLabel}
                                        </span>
                                    )}
                                </div>

                                <h2 id="project-modal-title" className="modal-article-title">
                                    {selectedProject.title}
                                </h2>
                                <p className="modal-intro-text">{selectedProject.description}</p>

                                {selectedProject.scopeNote && (
                                    <div className="project-scope-callout">
                                        {selectedProject.scopeNote}
                                    </div>
                                )}

                                <h4 className="modal-section-subtitle">Key Development Areas</h4>
                                <ul className="modal-details-list">
                                    {selectedProject.allDetails.map((detail, idx) => (
                                        <li key={idx}>
                                            <FiCheck className="feature-check" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>

                                <h4 className="modal-section-subtitle">Technologies</h4>
                                <div className="project-tech-tags" style={{ marginBottom: '1.5rem' }}>
                                    {selectedProject.tags.map((tag, tIdx) => (
                                        <span key={tIdx} className="tech-badge">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={() => setSelectedProject(null)}
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
