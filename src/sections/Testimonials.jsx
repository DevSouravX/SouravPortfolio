import { motion } from 'framer-motion';
import { FaAward, FaCode, FaTrophy } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const certifications = [
  {
    title: 'AWS Cloud Practitioner Certificate',
    issuer: 'Udemy (Instructor: Stephane Maarek)',
    date: 'Mar 2024',
    icon: '☁️',
    accent: '#ff9900',
    bullets: [
      'Completed 16+ hours of hands-on AWS training with practical labs on EC2, S3, IAM, Lambda, and VPC.',
      'Explored cost-optimisation and scalability principles applicable to cloud-based product management.',
    ],
  },
  {
    title: 'Web Development Certification Program',
    issuer: 'Coursera (Meta Front-End Developer Path)',
    date: 'Jul 2023',
    icon: '🌐',
    accent: '#3b82f6',
    bullets: [
      'Completed coursework on HTML, CSS, JavaScript, React, and responsive UI design with 3 capstone projects.',
      'Applied UX/UI principles aligned with user-centered product development.',
    ],
  },
];

const codingProfiles = [
  {
    platform: 'CodeChef',
    handle: 'souravroy1928',
    stat: 'Max Rating: 1889 (4 Star)',
    href: 'https://www.codechef.com/users/souravroy1928',
    icon: <FaTrophy />,
    accent: '#ffc107',
  },
  {
    platform: 'LeetCode',
    handle: 'souravroydeys',
    stat: 'Max Rating: 1742, 250+ questions solved',
    href: 'https://leetcode.com/souravroydeys',
    icon: <SiLeetcode />,
    accent: '#f97316',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '20%', right: '-10%',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%)',
        zIndex: -1
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Section heading */}
          <div style={{ marginBottom: 60 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Achievements</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
              Certifications & <span className="gradient-text">Coding Profile</span>
            </h2>
          </div>

          {/* Certifications */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28, marginBottom: 48 }}>
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass"
                style={{
                  padding: '36px',
                  borderRadius: 24,
                  border: `1px solid ${cert.accent}20`,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* accent glow */}
                <div style={{
                  position: 'absolute', top: -40, right: -40,
                  width: 120, height: 120,
                  background: `radial-gradient(circle, ${cert.accent}20, transparent 70%)`,
                  borderRadius: '50%',
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 16, fontSize: '1.6rem',
                    background: `${cert.accent}15`, border: `1px solid ${cert.accent}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {cert.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 4px', color: '#f1f5f9', lineHeight: 1.3 }}>{cert.title}</h3>
                    <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, fontStyle: 'italic' }}>{cert.issuer}</p>
                  </div>
                </div>

                <span style={{
                  display: 'inline-block', fontSize: '0.72rem', fontWeight: 600,
                  padding: '4px 12px', borderRadius: 9999, marginBottom: 16,
                  background: `${cert.accent}15`, border: `1px solid ${cert.accent}30`,
                  color: cert.accent,
                }}>
                  {cert.date}
                </span>

                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {cert.bullets.map((b, bi) => (
                    <li key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <span style={{ minWidth: 5, height: 5, borderRadius: '50%', background: cert.accent, marginTop: 8, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.6 }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Coding Profiles */}
          <div>
            <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0ff0c0', marginBottom: 20, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Coding Profiles
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
              {codingProfiles.map((cp, i) => (
                <motion.a
                  key={cp.platform}
                  href={cp.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass"
                  style={{
                    borderRadius: 18, padding: '24px 28px',
                    display: 'flex', alignItems: 'center', gap: 18,
                    border: `1px solid ${cp.accent}20`,
                    textDecoration: 'none',
                    transition: 'border-color 0.3s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = cp.accent + '50'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = cp.accent + '20'}
                >
                  <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: `${cp.accent}15`, border: `1px solid ${cp.accent}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem', color: cp.accent, flexShrink: 0,
                  }}>
                    {cp.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>{cp.platform}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: 4 }}>@{cp.handle}</div>
                    <div style={{ fontSize: '0.82rem', color: cp.accent, fontWeight: 600 }}>{cp.stat}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
