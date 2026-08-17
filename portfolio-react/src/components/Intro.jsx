import React from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiServer, FiDatabase, FiMonitor, FiCpu, FiGitBranch } from 'react-icons/fi';
import '../styles/intro.css';

const Intro = () => {
    const services = [
        {
            icon: <FiLayout />,
            title: 'Frontend Engineering',
            desc: 'Designing pixel-perfect, responsive interfaces using React, JavaScript, modern CSS, Bootstrap, and Framer Motion.',
            skills: ['React', 'JavaScript', 'HTML5/CSS3', 'Tailwind', 'Bootstrap']
        },
        {
            icon: <FiServer />,
            title: 'Backend & APIs',
            desc: 'Developing secure, scalable server-side architectures and RESTful microservices with Spring Boot and PHP.',
            skills: ['Spring Boot', 'Java', 'PHP', 'REST APIs', 'JWT Auth']
        },
        {
            icon: <FiDatabase />,
            title: 'Database Architecture',
            desc: 'Designing normalized relational schemas and NoSQL collections with efficient query optimization and data integrity.',
            skills: ['MySQL', 'MongoDB', 'Oracle DB', 'SQL Server']
        },
        {
            icon: <FiMonitor />,
            title: 'Desktop Software',
            desc: 'Engineering robust Windows desktop management systems with user authorization and automated reporting modules.',
            skills: ['C#', '.NET Framework', 'Windows Forms', 'Reporting']
        },
        {
            icon: <FiCpu />,
            title: 'OOP & System Design',
            desc: 'Applying solid Object-Oriented principles, algorithmic efficiency, and clean code patterns for maintainable software.',
            skills: ['Java OOP', 'C / C++', 'Data Structures', 'Algorithms']
        },
        {
            icon: <FiGitBranch />,
            title: 'DevOps & Tooling',
            desc: 'Leveraging modern version control, automated build processes, Docker containerization, and agile sprint collaboration.',
            skills: ['Git & GitHub', 'Docker', 'Postman', 'Figma', 'PowerBI']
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
