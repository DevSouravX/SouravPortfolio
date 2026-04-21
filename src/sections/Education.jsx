import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';

const education = [
  {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'SJB Institute of Technology',
    location: 'Bengaluru, Karnataka',
    period: '2021 – 2025',
    detail: 'CGPA: 8.26',
    icon: <FaGraduationCap size={22} />,
    accent: '#0ff0c0',
  },
  {
    degree: 'Intermediate, Class 12',
    institution: 'Tata DAV School',
    location: 'Jamadoba, Jharkhand',
    period: '2020 – 2021',
    detail: 'Science Stream',
    icon: <FaSchool size={22} />,
    accent: '#8b5cf6',
  },
];

export function Education() {
  return (
    <section id="education" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div style={{ marginBottom: 60 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Academic Background</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
              My <span className="gradient-text">Education</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {education.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                style={{ display: 'flex', gap: 28, alignItems: 'flex-start' }}
              >
                {/* Timeline dot */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4, flexShrink: 0 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${edu.accent}30, ${edu.accent}10)`,
                    border: `2px solid ${edu.accent}50`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: edu.accent,
                    boxShadow: `0 0 20px ${edu.accent}30`,
                  }}>
                    {edu.icon}
                  </div>
                  {idx < education.length - 1 && (
                    <div style={{
                      width: 2, flex: 1, minHeight: 40, marginTop: 12,
                      background: `linear-gradient(to bottom, ${edu.accent}40, transparent)`,
                    }} />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass border-gradient-animate"
                  style={{
                    borderRadius: 24, padding: '32px 36px', flex: 1,
                    borderLeft: `3px solid ${edu.accent}40`,
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0 0 6px', color: '#f1f5f9' }}>
                        {edu.institution}
                      </h3>
                      <p style={{ fontSize: '0.95rem', margin: '0 0 6px', color: edu.accent, fontWeight: 600, fontStyle: 'italic' }}>
                        {edu.degree}
                      </p>
                      <span style={{ fontSize: '0.82rem', color: '#64748b' }}>📍 {edu.location}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                      <span style={{
                        fontSize: '0.78rem', fontWeight: 600, padding: '5px 14px', borderRadius: 9999,
                        background: `${edu.accent}15`, border: `1px solid ${edu.accent}35`,
                        color: edu.accent, whiteSpace: 'nowrap',
                      }}>
                        {edu.period}
                      </span>
                      <span style={{
                        fontSize: '0.82rem', fontWeight: 700, padding: '4px 12px', borderRadius: 9999,
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                        color: '#e2e8f0',
                      }}>
                        {edu.detail}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
