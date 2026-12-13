import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaPen, FaDumbbell } from 'react-icons/fa';
import { usePortfolioData } from '../admin/context/AdminDataContext';
import { getIconComponent } from '../admin/components/IconResolver';
import './About.css';

const staticHighlights = [
  { icon: FaCode, label: 'Web & App Developer' },
  { icon: FaPalette, label: 'Graphic Designer' },
  { icon: FaPen, label: 'Content Writer' },
  { icon: FaDumbbell, label: '3 Years Martial Arts' },
];

const staticStats = [
  { number: '15+', label: 'Projects' },
  { number: '3+', label: 'Years Coding' },
  { number: '10+', label: 'Clients' },
  { number: '5+', label: 'Skills' },
];

const staticParagraphs = [
  "I'm Muhammad Umar.",
  "A Full Stack Developer, Product Founder, Digital Creator, and Writer passionate about building scalable digital ecosystems. I am the Founder & Owner of AXENDRA (my flagship cloud-synced project command center and zero-knowledge vault managing 29+ software products), Kamplyra (an all-in-one student super app and campus marketplace), and LogFroze (a multi-surface food delivery and vendor marketplace ecosystem).",
  "With 3 years of martial arts training in Shotokan Karate, I bring the same discipline, focus, and consistency to every system I architect. I believe in continuous learning, clean engineering, and products built for real-world impact.",
  "My approach combines technical precision with product ownership — whether I'm engineering full-stack Next.js, React Native, and Laravel platforms, designing brand systems, or leading end-to-end delivery.",
];

const ventures = [
  {
    name: 'AXENDRA',
    role: 'Flagship Platform · Founder',
    flagship: true,
    description:
      'Centralized, cloud-synced project management command center & PWA tracking 29+ personal, client, and startup products with live site/DB health monitoring, cloud account mapping, and zero-knowledge KeyNest encryption.',
    stack: 'Next.js 16 • Supabase • RLS • KeyNest Vault',
  },
  {
    name: 'KAMPLYRA',
    role: 'Founder',
    flagship: false,
    description:
      'All-in-one connected student super app, academic operating system, and multi-tenant campus marketplace with Mr. Paper AI assistant, digital classrooms, and verified campus commerce.',
    stack: 'React Native / Expo • Laravel • Filament • AI',
  },
  {
    name: 'LogFroze',
    role: 'Founder',
    flagship: false,
    description:
      'Multi-surface homemade food delivery & multi-vendor marketplace ecosystem spanning multi-role mobile apps, Laravel API, web-admin portal, ordering kiosk software, and Safepay/PayFast payments.',
    stack: 'Expo • Laravel • React • Safepay & PayFast',
  },
];

export default function About() {
  const { heroAbout } = usePortfolioData();

  const stats = (heroAbout?.stats && heroAbout.stats.length > 0) ? heroAbout.stats : staticStats;
  const paragraphs = (heroAbout?.introParagraphs && heroAbout.introParagraphs.length > 0)
    ? heroAbout.introParagraphs
    : staticParagraphs;
  const title = heroAbout?.title || 'Full Stack - Developer';

  // Resolve highlights — context stores string icon names, static data has components
  const highlights = (heroAbout?.highlights && heroAbout.highlights.length > 0)
    ? heroAbout.highlights.map(h => ({ ...h, icon: getIconComponent(h.icon) }))
    : staticHighlights;

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">About Me</span>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-subtitle">
            A multidisciplinary creator bridging technology, design, and communication.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-photo-wrapper"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-photo">
              <div className="about-photo-placeholder">
                <img src="/about/my-image.webp" alt="Alan Hanma Umar" loading="lazy" decoding="async" />
              </div>
              <div className="about-photo-border" />
            </div>

            <div className="about-highlights">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  className="about-highlight-item"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                >
                  <h.icon />
                  <span>{h.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3 className="about-intro">
              {title.includes('-') ? (
                <><span className="text-primary">{title.split('-')[0].trim()}</span>{' - '}{title.split('-').slice(1).join('-').trim()}</>
              ) : title}
            </h3>

            {paragraphs.map((para, i) => (
              <p key={i} className="about-text">{para}</p>
            ))}

            <div className="about-stats">
              {stats.map((stat, i) => (
                <div key={i} className="about-stat">
                  <span className="about-stat-number">{stat.number}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Ventures & Ownership Showcase */}
        <motion.div
          className="about-ventures"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-ventures-header">
            <h3 className="about-ventures-title">Owned Platforms &amp; Ventures</h3>
            <p className="about-ventures-sub">Products founded, architected, and owned end-to-end</p>
          </div>
          <div className="about-ventures-grid">
            {ventures.map((v) => (
              <div
                key={v.name}
                className={`about-venture-card card-base ${v.flagship ? 'about-venture-card--flagship' : ''}`}
              >
                <div className="about-venture-top">
                  <h4 className="about-venture-name">{v.name}</h4>
                  <span className={`about-venture-role ${v.flagship ? 'about-venture-role--flagship' : ''}`}>
                    {v.role}
                  </span>
                </div>
                <p className="about-venture-desc">{v.description}</p>
                <p className="about-venture-stack">{v.stack}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
