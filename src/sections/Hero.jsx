import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaEnvelope, FaFileDownload, FaEdit, FaTimes } from 'react-icons/fa';
import { usePortfolioData } from '../admin/context/AdminDataContext';
import ParticlesBackground from '../components/ParticlesBackground';
import './Hero.css';

const roles = ['Full Stack Developer', 'Product Founder', 'Digital Creator', 'Tech Builder', 'Problem Solver'];

const ownedVentures = [
  {
    name: 'AXENDRA',
    logo: '/logos/axendra-logo.svg',
    logoClass: 'hero-venture-logo--axendra',
    flagship: true,
    statement: 'Centralized cloud command center & zero-knowledge vault managing 29+ products.',
    cta: {
      label: 'View Projects',
      href: '#projects',
      Icon: FaArrowRight,
      primary: true,
    },
  },
  {
    name: 'Kamplyra',
    logo: '/logos/kamplyra-logo.webp',
    logoClass: 'hero-venture-logo--kamplyra',
    flagship: false,
    statement: 'All-in-one student super app, academic OS, and verified campus marketplace.',
    cta: {
      label: 'Contact Me',
      href: '#contact',
      Icon: FaEnvelope,
      primary: false,
    },
  },
  {
    name: 'LogFroze',
    logo: '/logos/logfroze-logo.webp',
    logoClass: 'hero-venture-logo--logfroze',
    flagship: false,
    statement: 'Multi-surface homemade food delivery and multi-vendor marketplace ecosystem.',
    cta: {
      label: 'Resume',
      href: '/UMAR_Resume.pdf',
      Icon: FaFileDownload,
      external: true,
      primary: false,
    },
  },
];

export default function Hero() {
  const { lastUpdatedDate, updateLastUpdatedDate, isAdmin } = usePortfolioData();
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditingDate, setIsEditingDate] = useState(false);
  const [dateDraft, setDateDraft] = useState(lastUpdatedDate || 'September 18, 2026');

  useEffect(() => {
    setDateDraft(lastUpdatedDate || 'September 18, 2026');
  }, [lastUpdatedDate]);

  useEffect(() => {
    const currentWord = roles[roleIndex];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(() => {
        setText(isDeleting
          ? currentWord.substring(0, text.length - 1)
          : currentWord.substring(0, text.length + 1)
        );
      }, isDeleting ? 40 : 80);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero-section">
      <ParticlesBackground />
      <div className="hero-gradient" />

      <div className="hero-shell">
        <div className="hero-top-layout">
          <div className="profile-hero-content">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
              <img
                src="/logos/pwa-logo.webp"
                alt="Alan"
                className="hero-logo"
                width="220"
                height="220"
                decoding="async"
                fetchPriority="high"
              />
            </motion.div>

            <div className="hero-text-content">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
              >
                <div className="hero-badge">
                  <span className="hero-badge-dot" />
                  Available for Opportunities
                </div>
              </motion.div>

              <motion.h1
                className="hero-name"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14 }}
              >
                MUHAMMAD UMAR <span className="hero-name-accent">@ALAN</span>
              </motion.h1>

              <motion.div
                className="hero-role"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
              >
                <span className="hero-role-prefix">I&apos;m a </span>
                <span className="hero-role-text">{text}</span>
                <span className="hero-cursor">|</span>
              </motion.div>

              <motion.p
                className="hero-description"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.36 }}
              >
                Building full-stack platforms, mobile ecosystems, and digital products through code, design, and storytelling.
              </motion.p>
            </div>
          </div>

          {/* Latest Portfolio Updation Date — Top-right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="hero-update-wrapper"
          >
            <div
              className={`hero-update-badge ${isAdmin ? 'admin-editable' : ''}`}
              onClick={isAdmin ? () => setIsEditingDate((prev) => !prev) : undefined}
              title={isAdmin ? 'Admin Mode: Click to edit portfolio update date' : undefined}
            >
              <div className="hero-update-star-container">
                <img
                  src="/Update_star.png"
                  alt="Portfolio Update Star"
                  className="hero-update-star-img"
                />
              </div>
              <div className="hero-update-content-block">
                <span className="hero-update-label">Latest Update</span>
                <span className="hero-update-date">{lastUpdatedDate}</span>
              </div>
              {isAdmin && (
                <span className="hero-update-edit-hint" title="Edit date">
                  <FaEdit />
                </span>
              )}
            </div>

            {/* Admin Quick Date Edit Popover */}
            {isAdmin && isEditingDate && (
              <div className="hero-date-edit-popover" onClick={(e) => e.stopPropagation()}>
                <div className="hero-date-edit-header">
                  <span>Edit Update Date</span>
                  <button
                    type="button"
                    className="hero-date-edit-close"
                    onClick={() => setIsEditingDate(false)}
                    title="Close"
                  >
                    <FaTimes />
                  </button>
                </div>
                <input
                  type="text"
                  value={dateDraft}
                  onChange={(e) => setDateDraft(e.target.value)}
                  placeholder="e.g. September 18, 2026"
                  className="hero-date-edit-input"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (dateDraft.trim()) updateLastUpdatedDate(dateDraft.trim());
                      setIsEditingDate(false);
                    } else if (e.key === 'Escape') {
                      setIsEditingDate(false);
                    }
                  }}
                />
                <div className="hero-date-edit-actions">
                  <button
                    type="button"
                    className="hero-date-btn hero-date-btn--today"
                    onClick={() => {
                      const today = new Date().toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      });
                      setDateDraft(today);
                    }}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    className="hero-date-btn hero-date-btn--month"
                    style={{ background: 'rgba(255, 255, 255, 0.08)', color: '#cbd5e1' }}
                    onClick={() => {
                      const month = new Date().toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                      });
                      setDateDraft(month);
                    }}
                    title="Set to Current Month"
                  >
                    Month
                  </button>
                  <button
                    type="button"
                    className="hero-date-btn hero-date-btn--save"
                    onClick={() => {
                      if (dateDraft.trim()) {
                        updateLastUpdatedDate(dateDraft.trim());
                      }
                      setIsEditingDate(false);
                    }}
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Centered Venture Ownership Showcase — 3 separate round circles with CTA buttons below each */}
        <motion.div
          className="hero-ownership-showcase"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5 }}
        >
          <span className="hero-ownership-heading">Owner of</span>
          <div className="hero-ventures-row">
            {ownedVentures.map((venture) => {
              const CtaIcon = venture.cta.Icon;
              return (
                <div key={venture.name} className="hero-venture-slot">
                  <a
                    href="#projects"
                    className={`hero-venture-item ${venture.flagship ? 'hero-venture-item--flagship' : ''}`}
                  >
                    <div className={`hero-venture-circle ${venture.flagship ? 'hero-venture-circle--flagship' : ''}`}>
                      <img
                        src={venture.logo}
                        alt={`${venture.name} logo`}
                        className={`hero-venture-logo ${venture.logoClass}`}
                        width="56"
                        height="56"
                        decoding="async"
                      />
                    </div>
                    <h2 className="hero-venture-name">{venture.name}</h2>
                    <p className="hero-venture-line">{venture.statement}</p>
                  </a>

                  <a
                    href={venture.cta.href}
                    target={venture.cta.external ? '_blank' : undefined}
                    rel={venture.cta.external ? 'noopener noreferrer' : undefined}
                    title={venture.cta.external ? 'View/Download Resume' : undefined}
                    className={`hero-slot-btn ${venture.cta.primary ? 'btn-primary-custom' : 'btn-outline-custom'}`}
                  >
                    {venture.cta.label} <CtaIcon />
                  </a>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="scroll-line" />
        </motion.div>
      </div>
    </section>
  );
}
