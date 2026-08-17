import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
    FiMail, FiPhone, FiMapPin, FiSend, FiCopy, FiCheck,
    FiGithub, FiLinkedin, FiArrowUpRight
} from 'react-icons/fi';
import { FaMediumM } from 'react-icons/fa';
import '../styles/contact.css';

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState(null); // 'sending', 'success', 'error'
    const [copiedItem, setCopiedItem] = useState(null);

    const copyToClipboard = (text, type) => {
        navigator.clipboard.writeText(text);
        setCopiedItem(type);
        setTimeout(() => setCopiedItem(null), 3000);
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        const SERVICE_ID = 'service_57tdzm9';
        const TEMPLATE_ID = 'template_mh5zzl3';
        const PUBLIC_KEY = '5w722dwfpIA77AxB0';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then(() => {
                setStatus('success');
                if (form.current) form.current.reset();
                setTimeout(() => setStatus(null), 6000);
            })
            .catch((error) => {
                console.error('Email error:', error);
                setStatus('error');
                setTimeout(() => setStatus(null), 6000);
            });
    };

    return (
        <section id="contact" className="contact-section">
            <div className="section-container">
                {/* Header */}
                <div className="section-header">
                    <span className="section-tag">Let's Connect</span>
                    <h2 className="section-title">
                        Get In <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="section-subtitle">
                        Whether you are looking for a passionate developer for your team, have a question, or want to discuss opportunities, my inbox is always open.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="contact-grid">
                    {/* Left Column: Direct Info Cards */}
                    <div className="contact-info-col">
                        {/* Direct Contact Cards */}
                        <div className="contact-info-card glass-card">
                            <div className="info-card-icon-box">
                                <FiMail />
                            </div>
                            <div className="info-card-text">
                                <span className="info-card-label">Email Address</span>
                                <a href="mailto:bhanukaprabhath28@gmail.com" className="info-card-value">
                                    bhanukaprabhath28@gmail.com
                                </a>
                            </div>
                            <button
                                type="button"
                                className="copy-action-btn"
                                onClick={() => copyToClipboard('bhanukaprabhath28@gmail.com', 'email')}
                                title="Copy Email"
                            >
                                {copiedItem === 'email' ? <FiCheck className="copied-icon" /> : <FiCopy />}
                            </button>
                        </div>

                        <div className="contact-info-card glass-card">
                            <div className="info-card-icon-box">
                                <FiPhone />
                            </div>
                            <div className="info-card-text">
                                <span className="info-card-label">Phone &amp; WhatsApp</span>
                                <a href="tel:0764982653" className="info-card-value">
                                    +94 76 498 2653
                                </a>
                            </div>
                            <button
                                type="button"
                                className="copy-action-btn"
                                onClick={() => copyToClipboard('+94764982653', 'phone')}
                                title="Copy Phone Number"
                            >
                                {copiedItem === 'phone' ? <FiCheck className="copied-icon" /> : <FiCopy />}
                            </button>
                        </div>

                        <div className="contact-info-card glass-card">
                            <div className="info-card-icon-box">
                                <FiMapPin />
                            </div>
                            <div className="info-card-text">
                                <span className="info-card-label">Location</span>
                                <span className="info-card-value">
                                    No 94, Alakolagala, Boragas, Sri Lanka
                                </span>
                            </div>
                        </div>

                        {/* Social Channels */}
                        <div className="social-channels-card glass-card">
                            <h4 className="social-card-title">Professional Profiles</h4>
                            <div className="social-links-row">
                                <a
                                    href="https://www.linkedin.com/in/bhanuka-prabhath"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-btn linkedin"
                                    title="LinkedIn"
                                >
                                    <FiLinkedin />
                                    <span>LinkedIn</span>
                                    <FiArrowUpRight className="arrow-corner" />
                                </a>
                                <a
                                    href="https://github.com/PrabhathHMB"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-btn github"
                                    title="GitHub"
                                >
                                    <FiGithub />
                                    <span>GitHub</span>
                                    <FiArrowUpRight className="arrow-corner" />
                                </a>
                                <a
                                    href="https://medium.com/@bhanukaprabhath801"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-btn medium"
                                    title="Medium Articles"
                                >
                                    <FaMediumM />
                                    <span>Medium</span>
                                    <FiArrowUpRight className="arrow-corner" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="contact-form-col">
                        <div className="form-card glass-card">
                            <h3 className="form-card-title">Send a Direct Message</h3>
                            <p className="form-card-subtitle">
                                Fill in the details below and I will get back to you promptly.
                            </p>

                            <form ref={form} onSubmit={sendEmail} className="styled-contact-form">
                                <div className="input-field-group">
                                    <label htmlFor="name" className="input-label">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        placeholder="e.g. John Doe"
                                        className="form-control"
                                    />
                                </div>

                                <div className="input-field-group">
                                    <label htmlFor="email" className="input-label">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        placeholder="e.g. john@example.com"
                                        className="form-control"
                                    />
                                </div>

                                <div className="input-field-group">
                                    <label htmlFor="message" className="input-label">Your Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        required
                                        placeholder="Write your project details or inquiry here..."
                                        className="form-control textarea"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="btn btn-primary form-submit-btn"
                                >
                                    {status === 'sending' ? (
                                        <span>Sending Message...</span>
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <FiSend />
                                        </>
                                    )}
                                </button>

                                {status === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="form-alert success"
                                    >
                                        <FiCheck className="alert-icon" />
                                        <span>Thank you! Your message was sent successfully.</span>
                                    </motion.div>
                                )}

                                {status === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="form-alert error"
                                    >
                                        <span>Could not send message. Please email me directly at bhanukaprabhath28@gmail.com</span>
                                    </motion.div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
