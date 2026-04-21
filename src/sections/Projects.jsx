import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'NexCart',
    subtitle: 'Full Stack E-Commerce Platform',
    description:
      'A full-stack e-commerce platform enabling authentication, product browsing, checkout, payments, and order tracking. Implemented secure backend APIs with JWT-based authentication and integrated Razorpay/COD payment workflows. Designed an admin dashboard for managing products, orders, customers, and coupons, along with analytics and system operations.',
    techs: ['HTML', 'CSS', 'React', 'Spring Boot', 'MySQL', 'JWT', 'Razorpay'],
    github: 'https://github.com/DevSouravX/NexCart',
    demo: '#',
    accent: '#3b82f6',
    icon: '🛒',
  },
  {
    title: 'AI Elderly Care Monitoring',
    subtitle: 'Real-Time Safety System',
    description:
      'A real-time fall detection system using Python, YOLOv8, and OpenCV to monitor elderly safety. Performed end-to-end testing and debugging to validate video processing, model inference, and alerting workflows. Optimised reliability of video processing pipelines with performance tuning and SMTP alert integration.',
    techs: ['Python', 'YOLOv8', 'OpenCV', 'SMTP', 'Machine Learning', 'HTML', 'CSS'],
    github: 'https://github.com/DevSouravX',
    demo: '#',
    accent: '#8b5cf6',
    icon: '🤖',
  },
  {
    title: 'Cloud Automation Dashboard',
    subtitle: 'AWS Resource Monitor',
    description:
      'Engineered a cloud automation dashboard to monitor AWS resource utilisation and ensure high system uptime. Integrated multiple AWS services (EC2, S3, CloudWatch) to enable real-time tracking and optimise resource performance. Worked with distributed cloud services to enable secure data movement and API-based data exchange.',
    techs: ['AWS EC2', 'S3', 'CloudWatch', 'Lambda', 'REST APIs', 'Python'],
    github: 'https://github.com/DevSouravX',
    demo: '#',
    accent: '#f97316',
    icon: '☁️',
  },
];

export function Projects() {
  return (
    <section id="projects" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div style={{ marginBottom: 60 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>What I've Built</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="glass project-card"
                style={{ borderRadius: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                {/* Header banner */}
                <div style={{
                  height: 160, position: 'relative', overflow: 'hidden',
                  background: `radial-gradient(circle at 30% 50%, ${p.accent}22, transparent 60%), radial-gradient(circle at 70% 50%, ${p.accent}11, transparent 60%)`,
                  borderBottom: `1px solid ${p.accent}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{
                    fontSize: '4rem', opacity: 0.8,
                    filter: 'drop-shadow(0 0 20px ' + p.accent + '66)',
                  }}>
                    {p.icon}
                  </div>
                  <div style={{
                    position: 'absolute', top: 16, right: 16,
                    width: 8, height: 8, borderRadius: '50%',
                    background: p.accent, boxShadow: `0 0 12px ${p.accent}`,
                  }} />
                </div>

                {/* Content */}
                <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ marginBottom: 6 }}>
                    <span style={{ fontSize: '0.7rem', color: p.accent, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                      {p.subtitle}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 12px', color: '#f1f5f9' }}>{p.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.75, flex: 1, marginBottom: 20 }}>{p.description}</p>

                  {/* Tech tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                    {p.techs.map(t => (
                      <span key={t} style={{
                        fontSize: '0.72rem', fontWeight: 600, padding: '4px 10px', borderRadius: 9999,
                        background: p.accent + '15', border: `1px solid ${p.accent}40`, color: p.accent,
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div style={{ display: 'flex', gap: 12 }}>
                    <a href={p.github} target="_blank" rel="noreferrer" style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      fontSize: '0.8rem', fontWeight: 600, padding: '8px 16px', borderRadius: 9999,
                      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                      color: '#94a3b8', textDecoration: 'none', transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                    >
                      <FaGithub /> View Code
                    </a>
                    <a href={p.demo} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      fontSize: '0.8rem', fontWeight: 600, padding: '8px 16px', borderRadius: 9999,
                      background: p.accent + '20', border: `1px solid ${p.accent}50`,
                      color: p.accent, textDecoration: 'none', transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = p.accent + '35'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = p.accent + '20'; }}
                    >
                      <FaExternalLinkAlt size={12} /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
