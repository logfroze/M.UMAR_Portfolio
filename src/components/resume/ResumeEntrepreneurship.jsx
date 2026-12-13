import { FaExternalLinkAlt } from 'react-icons/fa';
import './ResumeSection.css';

export default function ResumeEntrepreneurship({ data }) {
  const ventures = data.ventures && data.ventures.length > 0
    ? data.ventures
    : [
        {
          badge: 'lg',
          name: data.company || 'LOG FROZE',
          role: 'Founder & Owner',
          description: data.description,
          link: data.link,
        },
      ];

  return (
    <div className="resume-section resume-entrepreneurship-section">
      <div className="resume-section-heading">
        <span className="resume-section-icon" aria-hidden="true">◆</span>
        <h3>{data.title || 'ENTREPRENEURSHIP & OWNERSHIP'}</h3>
      </div>
      <div className="resume-ventures-list">
        {ventures.map((venture, idx) => (
          <div key={idx} className="resume-box-item">
            <div className="resume-box-icon-sq resume-box-icon-sq--solid">
              <span className="resume-box-logo-text">{venture.badge}</span>
            </div>
            <div className="resume-box-content">
              <h4 className="resume-box-title">
                {venture.name}
                {venture.role && <span className="resume-box-role-tag">{venture.role}</span>}
              </h4>
              <p className="resume-entrepre-desc">{venture.description}</p>
              {venture.link && (
                <a
                  href={venture.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-entrepre-link"
                >
                  <span>Visit Website: {venture.link.replace('https://', '')}</span>
                  <FaExternalLinkAlt className="resume-link-icon" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
