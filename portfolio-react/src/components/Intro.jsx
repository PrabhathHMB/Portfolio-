import React from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiServer, FiDatabase, FiMonitor, FiCpu, FiGitBranch } from 'react-icons/fi';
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
            title: 'Enterprise & Web Platforms',
            desc: 'Contributing to production healthcare, B2B, and media platforms as well as Java, Spring Boot, and .NET applications.',
            skills: ['Spring Boot', '.NET / C#', 'Java', 'Stored Procedures', 'Maintenance']
        },
        {
            icon: <FiGitBranch />,
            title: 'Testing & DevOps Tooling',
            desc: 'Ensuring reliability with automated Jest tests, Postman API verification, Dockerized environments, and Git/GitHub workflows.',
            skills: ['Docker', 'Jest', 'Postman', 'Git & GitHub', 'DBeaver']
        }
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
            </div>
        </section>
    );
};

export default Intro;
