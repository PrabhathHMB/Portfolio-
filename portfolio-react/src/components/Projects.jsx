import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiGithub, FiChevronLeft, FiChevronRight, FiCheck,
    FiBookOpen, FiLayers, FiX, FiClock, FiInfo, FiPlay, FiExternalLink
} from 'react-icons/fi';
import '../styles/project.css';

const Projects = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [slideIndices, setSlideIndices] = useState({});
    const [selectedProject, setSelectedProject] = useState(null);
    const [videoModalProject, setVideoModalProject] = useState(null);

    const carRentalImages = [
        '/assets/car_rental/login.png',
        '/assets/car_rental/main.png',
        '/assets/car_rental/manage_cars.png',
        '/assets/car_rental/manage_customers.png',
        '/assets/car_rental/summary.png'
    ];

    const studentManagementImages = [
        '/projects/student-management/screenshots/dashboard.png',
        '/projects/student-management/screenshots/students.png',
        '/projects/student-management/screenshots/classes.png',
        '/projects/student-management/screenshots/fees.png',
        '/projects/student-management/screenshots/attendance.png',
        '/projects/student-management/screenshots/notifications.png',
        '/projects/student-management/screenshots/login.png'
    ];

    const getSlideIndex = (projectId, length) => (slideIndices[projectId] || 0) % length;

    const nextSlide = (e, projectId, length) => {
        e.stopPropagation();
        setSlideIndices((prev) => ({
            ...prev,
            [projectId]: ((prev[projectId] || 0) + 1) % length
        }));
    };

    const prevSlide = (e, projectId, length) => {
        e.stopPropagation();
        setSlideIndices((prev) => ({
            ...prev,
            [projectId]: ((prev[projectId] || 0) - 1 + length) % length
        }));
    };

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
            mediaType: 'slideshow',
            images: studentManagementImages,
            videoUrl: '/projects/student-management/demo.mp4',
            posterUrl: '/projects/student-management/screenshots/dashboard.png',
            tags: ['React', 'Material UI', 'Redux Toolkit', 'Recharts', 'Node.js', 'Express', 'MongoDB'],
            description: 'A full-stack tuition management application featuring student directory management, class rosters, monthly fee tracking, attendance monitoring, notifications, and Recharts analytics dashboards.',
            features: [
                'Student directory with search, filtering, and Excel export',
                'Monthly fee tracking, payment status toggles, and attendance marking',
                'Interactive Recharts analytics dashboards powered by Redux Toolkit'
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
            images: carRentalImages,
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
                                                preload="none"
                                                className="project-video-player"
                                            >
                                                <source src={project.mediaSrc} type="video/mp4" />
                                                <source src={project.mediaSrc} type="video/quicktime" />
                                                Your browser does not support the video tag.
                                            </video>
                                        </div>
                                    ) : project.mediaType === 'slideshow' && project.images?.length > 0 ? (
                                        <div className="slideshow-wrapper">
                                            <img
                                                src={project.images[getSlideIndex(project.id, project.images.length)]}
                                                alt={`${project.title} screen ${getSlideIndex(project.id, project.images.length) + 1}`}
                                                className="slideshow-image"
                                                loading="lazy"
                                            />
                                            <div className="slideshow-controls">
                                                <button
                                                    type="button"
                                                    onClick={(e) => prevSlide(e, project.id, project.images.length)}
                                                    className="slide-btn prev"
                                                    aria-label="Previous Slide"
                                                >
                                                    <FiChevronLeft />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(e) => nextSlide(e, project.id, project.images.length)}
                                                    className="slide-btn next"
                                                    aria-label="Next Slide"
                                                >
                                                    <FiChevronRight />
                                                </button>
                                            </div>
                                            <div className="slideshow-indicators">
                                                {project.images.map((_, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`indicator-dot ${getSlideIndex(project.id, project.images.length) === idx ? 'active' : ''}`}
                                                        onClick={() => setSlideIndices((prev) => ({ ...prev, [project.id]: idx }))}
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

                                    {(project.videoUrl || project.liveDemoUrl || project.githubUrl) && (
                                        <div className="project-card-footer">
                                            {project.videoUrl && (
                                                <button
                                                    type="button"
                                                    className="btn btn-primary project-action-btn"
                                                    onClick={() => setVideoModalProject(project)}
                                                >
                                                    <FiPlay />
                                                    <span>Watch Video</span>
                                                </button>
                                            )}
                                            {project.liveDemoUrl && (
                                                <a
                                                    href={project.liveDemoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-secondary project-action-btn"
                                                >
                                                    <FiExternalLink />
                                                    <span>View Demo</span>
                                                </a>
                                            )}
                                            {project.githubUrl && (
                                                <a
                                                    href={project.githubUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-secondary project-action-btn"
                                                >
                                                    <FiGithub />
                                                    <span>Source Code</span>
                                                </a>
                                            )}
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

            {/* Video Demo Modal */}
            <AnimatePresence>
                {videoModalProject && (
                    <div className="modal-backdrop" onClick={() => setVideoModalProject(null)}>
                        <motion.div
                            className="article-modal glass-card project-video-modal"
                            initial={{ opacity: 0, scale: 0.94, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="video-modal-title"
                        >
                            <button
                                type="button"
                                className="modal-close-btn"
                                onClick={() => setVideoModalProject(null)}
                                aria-label="Close video demo"
                            >
                                <FiX size={20} />
                            </button>

                            <div className="modal-content-body">
                                <h2 id="video-modal-title" className="modal-article-title" style={{ marginBottom: '0.4rem' }}>
                                    {videoModalProject.title} — Demo Walkthrough
                                </h2>
                                <p className="modal-intro-text" style={{ marginBottom: '1rem' }}>
                                    {videoModalProject.description}
                                </p>

                                <div className="video-modal-player-wrap">
                                    <video
                                        key={videoModalProject.videoUrl}
                                        controls
                                        autoPlay
                                        playsInline
                                        poster={videoModalProject.posterUrl}
                                        className="video-modal-player"
                                    >
                                        <source src={videoModalProject.videoUrl} type="video/mp4" />
                                        Your browser does not support MP4 video playback.
                                    </video>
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
