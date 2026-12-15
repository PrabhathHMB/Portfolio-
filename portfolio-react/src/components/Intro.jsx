import React from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiServer, FiDatabase, FiMonitor, FiCpu, FiGitBranch, FiCheckCircle, FiBox } from 'react-icons/fi';
import { FaDocker } from 'react-icons/fa';
import '../styles/intro.css';

const Intro = () => {
    const services = [
        {
            icon: <FiLayout />,
            title: 'Frontend Engineering',
            desc: 'Building responsive, accessible interfaces and dashboards with React, Next.js, JavaScript, HTML5, CSS3, and Bootstrap.',
            skills: ['React', 'Next.js', 'JavaScript', 'HTML5/CSS3', 'Bootstrap']
        },
        {
            icon: <FiServer />,
            title: 'Backend & Microservices',
            desc: 'Developing scalable backend services, RESTful APIs, and asynchronous messaging with Node.js, NestJS, Express.js, PHP, and RabbitMQ.',
            skills: ['Node.js', 'NestJS', 'Express.js', 'PHP', 'RabbitMQ']
        },
        {
            icon: <FiDatabase />,
            title: 'Databases & Object Storage',
            desc: 'Managing schemas, stored procedures, migrations, and query optimization across relational, NoSQL, and object storage systems.',
            skills: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'MinIO']
        },
        {
            icon: <FiCpu />,
            title: 'Auth & API Architecture',
            desc: 'Implementing JWT authentication, JWKS token verification, RBAC, social OAuth flows, and OpenAPI-documented services.',
            skills: ['JWT & JWKS', 'REST APIs', 'Microservices', 'OpenAPI', 'RBAC']
        },
        {
            icon: <FiMonitor />,
            title: 'Full-Stack Web Platforms',
            desc: 'Contributing to healthcare, business, and e-commerce web platforms as well as Java, Spring Boot, and .NET applications.',
            skills: ['React.js', 'Next.js', 'Spring Boot', '.NET / C#', 'Stored Procedures']
        },
        {
            icon: <FiGitBranch />,
            title: 'Testing & Containerized Dev',
            desc: 'Ensuring reliability with automated Jest tests, Postman API verification, Docker & Docker Compose environments, and Git/GitHub workflows.',
            skills: ['Docker', 'Docker Compose', 'WSL2', 'Jest', 'Postman']
        }
    ];

    const dockerHighlights = [
        'Docker image creation and container lifecycle management',
        'Docker Compose configurations for multi-container development environments',
        'Container networking and persistent volume management',
        'Running NestJS microservices and supporting infrastructure in Docker',
        'PostgreSQL and RabbitMQ integration in local containerized environments',
        'Daily containerized workflow with Docker Desktop and WSL2'
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <section id="intro" className="intro-section">
            <div className="section-container">
                {/* Header */}
                <div className="section-header">
                    <span className="section-tag">Core Domains</span>
                    <h2 className="section-title">
                        What I Bring to the <span className="gradient-text">Table</span>
                    </h2>
                    <p className="section-subtitle">
                        Combining strong scientific analytical thinking with hands-on software development to deliver fast, reliable, and user-centric digital products.
                    </p>
                </div>

                {/* Services Grid */}
                <motion.div
                    className="services-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                >
                    {services.map((item, index) => (
                        <motion.div
                            key={index}
                            className="service-card glass-card"
                            variants={cardVariants}
                        >
                            <div className="service-icon-wrapper">
                                {item.icon}
                            </div>
                            <h3 className="service-title">{item.title}</h3>
                            <p className="service-description">{item.desc}</p>
                            <div className="service-tags">
                                {item.skills.map((skill, sIdx) => (
                                    <span key={sIdx} className="skill-pill">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Dedicated Docker & Microservices Experience Highlight */}
                <motion.div
                    className="docker-spotlight glass-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="docker-spotlight-header">
                        <div className="docker-spotlight-icon">
                            <FaDocker size={30} />
                        </div>
                        <div className="docker-spotlight-intro">
                            <span className="section-tag" style={{ marginBottom: '0.5rem' }}>
                                <FiBox size={13} /> Containerized Development
                            </span>
                            <h3 className="docker-spotlight-title">
                                Docker &amp; Microservices <span className="gradient-text">Experience</span>
                            </h3>
                            <p className="docker-spotlight-desc">
                                Practical experience building and running multi-container local development environments for NestJS microservices, PostgreSQL, RabbitMQ, and MinIO using Docker Desktop and WSL2.
                            </p>
                        </div>
                    </div>

                    <div className="docker-highlights-grid">
                        {dockerHighlights.map((point, idx) => (
                            <div key={idx} className="docker-highlight-item">
                                <FiCheckCircle className="docker-check-icon" />
                                <span>{point}</span>
                            </div>
                        ))}
                    </div>

                    <div className="docker-stack-row">
                        {['Docker', 'Docker Compose', 'Docker Desktop', 'WSL2', 'NestJS Microservices', 'PostgreSQL', 'RabbitMQ', 'Container Networking', 'Persistent Volumes'].map((tag) => (
                            <span key={tag} className="skill-pill">
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Intro;
