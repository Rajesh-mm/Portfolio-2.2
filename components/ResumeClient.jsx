'use client';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const ease = [0.22, 1, 0.36, 1];

const experience = [
  {
    role: 'UX Designer', company: 'Embitel Technologies',
    period: 'Jan 2025 – Present', location: 'Bengaluru, India',
    points: [
      'Designed end-to-end UX for enterprise and e-commerce platforms — onboarding flows, information architecture, and task efficiency.',
      'Led UX revamp of a Student Information System, simplifying navigation and reducing task completion time by 40% through improved hierarchy.',
      'Built interactive, development-ready Figma prototypes and collaborated with engineering for pixel-accurate implementation.',
      'Conducted usability evaluations, synthesised findings, and iterated designs to improve clarity, discoverability, and error handling.',
      'Built reusable Figma components and documentation, improving consistency and reducing handoff time.',
    ],
  },
  {
    role: 'UI/UX Intern', company: 'Embitel Technologies',
    period: 'Jun 2024 – Jan 2025', location: 'Bengaluru, India',
    points: [
      'Contributed to redesign of internal enterprise tools and a multi-store loyalty management platform.',
      'Conducted user interviews, survey analysis, and heuristic evaluations to identify usability gaps.',
      'Produced wireframes, task flows, and prototypes that accelerated client reviews and reduced iteration cycles.',
      'Partnered with frontend developers and QA to maintain design quality and resolve usability issues before release.',
    ],
  },
];

const projectsList = [
  {
    name: 'Enterprise Operations Dashboard',
    points: [
      'Designed a modular dashboard with cards, tables, and filters to simplify high-volume review tasks.',
      'Built a Figma component library improving design consistency and developer velocity.',
      'Improved task clarity using hierarchy, micro-interactions, and better information grouping.',
    ],
  },
  {
    name: 'Customer Engagement Platform',
    points: [
      'Redesigned loyalty enrollment and account flows, reducing steps and improving completion rates.',
      'Created scalable UI patterns (cards, forms, badges) used across multiple product modules.',
      'Improved usability through clearer grouping, content hierarchy, and better feedback states.',
    ],
  },
  {
    name: 'AI-Powered Support Assistant',
    points: [
      'Designed a conversational UI for an AI-driven support assistant used by internal teams and end users.',
      'Structured message types, quick replies, and guided workflows to reduce friction during task resolution.',
      'Applied usability best practices for readability, tone, and error handling in chat environments.',
    ],
  },
];

const skillGroups = [
  { cat: 'UX & Research',    val: 'User Research, Wireframing, Prototyping, Usability Testing, Interaction Design, Information Architecture, Design Documentation' },
  { cat: 'Design Systems',   val: 'Component Architecture, Style Guidelines, Pattern Libraries' },
  { cat: 'Tools',            val: 'Figma, FigJam' },
  { cat: 'Collaboration',    val: 'Agile, Jira, Developer Handoff, Cross-Functional Teamwork' },
  { cat: 'Frontend (basic)', val: 'HTML, CSS, JavaScript, Firebase, MySQL, MongoDB' },
];

function ResumeSection({ label, children }) {
  return (
    <div style={{ borderTop: '1px solid var(--rule)', padding: '26px 0', display: 'grid', gridTemplateColumns: 'clamp(90px,18%,130px) 1fr', gap: '18px', transition: 'border-color 0.4s' }}>
      <p className="t-label" style={{ color: 'var(--muted)', opacity: 0.65, paddingTop: '2px' }}>{label}</p>
      <div>{children}</div>
    </div>
  );
}

function ExpItem({ role, company, period, location, points }) {
  return (
    <div style={{ marginBottom: '22px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px', marginBottom: '10px' }}>
        <div>
          <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)' }}>{role}</p>
          <p className="t-xs" style={{ color: 'var(--muted)' }}>{company}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p className="t-xs" style={{ color: 'var(--muted)' }}>{period}</p>
          <p className="t-xs" style={{ color: 'var(--muted)', opacity: 0.65 }}>{location}</p>
        </div>
      </div>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {points.map((pt, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--muted)', flexShrink: 0, marginTop: '7px', opacity: 0.55 }} />
            <span className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65 }}>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ResumeClient() {
  return (
    <>
      <div className="no-print" style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(88px,11vh,130px) clamp(20px,4vw,40px) 28px' }}>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.58, ease }}
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '18px' }}>
          <div>
            <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '12px' }}>Résumé</p>
            <h1 className="t-display" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--ink)', fontWeight: 500, marginBottom: '5px' }}>
              Rajesh M Mysoremath
            </h1>
            <p className="t-sm" style={{ color: 'var(--muted)' }}>UX Designer · rajeshmm5321@gmail.com · Bengaluru</p>
          </div>
          <button onClick={() => window.print()} className="btn-dark no-print">
            Download PDF ↓
          </button>
        </motion.div>
      </div>

      <div id="resume-doc" style={{ maxWidth: '780px', margin: '0 auto', padding: '0 clamp(20px,4vw,40px) clamp(56px,7vw,88px)' }}>

        <ScrollReveal>
          <ResumeSection label="Profile">
            <p className="t-sm" style={{ color: 'var(--muted)', lineHeight: 1.75 }}>
              UX Designer with 2 years of experience at Embitel Technologies, designing digital products
              for enterprise and e-commerce domains. I specialise in transforming complex workflows into
              clear, scalable interfaces — through research, rapid prototyping, and close collaboration
              with engineering teams.
            </p>
          </ResumeSection>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <ResumeSection label="Experience">
            {experience.map(exp => <ExpItem key={exp.role + exp.period} {...exp} />)}
          </ResumeSection>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <ResumeSection label="Projects">
            {projectsList.map(({ name, points }) => (
              <div key={name} style={{ marginBottom: '18px' }}>
                <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '7px' }}>{name}</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {points.map((pt, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--muted)', flexShrink: 0, marginTop: '7px', opacity: 0.55 }} />
                      <span className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65 }}>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </ResumeSection>
        </ScrollReveal>

        <ScrollReveal delay={0.07}>
          <ResumeSection label="Skills & Tools">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))', gap: '10px' }}>
              {skillGroups.map(({ cat, val }) => (
                <div key={cat}>
                  <p className="t-xs" style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '2px' }}>{cat}</p>
                  <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.55 }}>{val}</p>
                </div>
              ))}
            </div>
          </ResumeSection>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <ResumeSection label="Education">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px' }}>
              <div>
                <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)' }}>B.Tech — Computer Science and Engineering</p>
                <p className="t-xs" style={{ color: 'var(--muted)' }}>PES University · Bengaluru</p>
              </div>
              <p className="t-xs" style={{ color: 'var(--muted)', opacity: 0.7 }}>2020 – 2024</p>
            </div>
          </ResumeSection>
        </ScrollReveal>

        <ScrollReveal delay={0.09}>
          <ResumeSection label="Certificates">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
              {['AWS Cloud 101 (AWS, 2023)', 'Web Development Bootcamp (Udemy, 2023)'].map(c => (
                <p key={c} className="t-xs" style={{ color: 'var(--muted)' }}>{c}</p>
              ))}
            </div>
          </ResumeSection>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ResumeSection label="Languages">
            <div style={{ display: 'flex', gap: '22px' }}>
              {['Kannada', 'English', 'Hindi'].map(l => (
                <span key={l} className="t-xs" style={{ color: 'var(--muted)' }}>{l}</span>
              ))}
            </div>
          </ResumeSection>
        </ScrollReveal>
      </div>
    </>
  );
}
