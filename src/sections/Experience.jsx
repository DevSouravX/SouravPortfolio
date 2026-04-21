import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Full Stack Developer Product Intern',
    company: 'TATA STEEL PVT LTD Prashikshan',
    location: 'Dhanbad, Jharkhand',
    period: 'Oct 2023 – Dec 2023',
    badge: '2023 · Internship',
    bullets: [
      'Developed full-stack web modules that optimised internal business workflows by aligning front-end interfaces with backend APIs.',
      'Collaborated with cross-functional teams to gather requirements and convert user insights into product-ready technical specifications.',
      'Actively participated in agile ceremonies including sprint planning, stand-ups, reviews, and retrospectives.',
    ],
    skills: ['Java', 'Spring Boot', 'REST APIs', 'HTML/CSS', 'Agile'],
    accent: '#0ff0c0',
  },
  {
    role: 'Cloud Product Associate Intern',
    company: 'INDIAN TECH KEYS',
    location: 'Bengaluru, Karnataka',
    period: 'Jan 2024 – Mar 2024',
    badge: '2024 · Internship',
    bullets: [
      'Engineered a cloud automation dashboard to monitor AWS resource utilisation and ensure high system uptime.',
      'Integrated multiple AWS services (EC2, S3, CloudWatch) to enable real-time tracking and optimise resource performance.',
      'Worked with distributed cloud services to enable secure data movement, API-based data exchange, and system-level validation.',
    ],
    skills: ['AWS EC2', 'S3', 'CloudWatch', 'Python', 'REST APIs'],
    accent: '#3b82f6',
  },
];

export function Experience() {
  return (
    <section id="experience" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div style={{ marginBottom: 60 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>My Journey</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
              Work <span className="gradient-text">Experience</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {experiences.map((exp, idx) => (
              <div key={exp.company} style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>
                {/* Timeline line */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 6, flexShrink: 0 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${exp.accent}, #3b82f6)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem', boxShadow: `0 0 25px ${exp.accent}55`,
                  }}>
                    💼
                  </div>
                  {idx < experiences.length - 1 && (
                    <div style={{ width: 2, flex: 1, background: 'linear-gradient(to bottom, rgba(15,240,192,0.2), transparent)', marginTop: 12, minHeight: 40 }} />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="glass border-gradient-animate"
                  style={{ borderRadius: 24, padding: '36px 40px', flex: 1 }}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
                    <div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px', color: '#f1f5f9' }}>
                        {exp.role}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{
                          fontSize: '1rem', fontWeight: 700,
                          background: `linear-gradient(135deg, ${exp.accent}, #3b82f6)`,
                          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>
                          {exp.company}
                        </span>
                        <span style={{ color: '#475569', fontSize: '0.8rem' }}>· {exp.location}</span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 4 }}>{exp.period}</div>
                    </div>
                    <span style={{
                      fontSize: '0.78rem', fontWeight: 600, padding: '6px 16px', borderRadius: 9999,
                      background: `rgba(15,240,192,0.08)`, border: `1px solid ${exp.accent}40`,
                      color: exp.accent, whiteSpace: 'nowrap',
                    }}>
                      {exp.badge}
                    </span>
                  </div>

                  {/* Bullets */}
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {exp.bullets.map((b, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}
                      >
                        <span style={{
                          minWidth: 6, height: 6, borderRadius: '50%',
                          background: exp.accent, marginTop: 8,
                          boxShadow: `0 0 8px ${exp.accent}`,
                          flexShrink: 0,
                        }} />
                        <span style={{ fontSize: '0.92rem', color: '#94a3b8', lineHeight: 1.7 }}>{b}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Skills used */}
                  <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ fontSize: '0.75rem', color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginRight: 12 }}>
                      Skills Used:
                    </span>
                    {exp.skills.map(s => (
                      <span key={s} style={{
                        fontSize: '0.75rem', padding: '3px 10px', borderRadius: 9999, marginRight: 6, marginTop: 4,
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                        color: '#64748b', display: 'inline-block',
                      }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
