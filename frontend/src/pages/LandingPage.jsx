import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BellRing,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Database,
  FileBarChart2,
  FileText,
  Layers,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  Users,
  X
} from 'lucide-react';
import './LandingPage.css';

const LEGAL_MODALS = {
  terms: {
    title: 'Terms & Conditions',
    sections: [
      {
        heading: '1. Platform Usage & Account Integrity',
        text: 'Candidates must register using accurate personal, contact, and academic details. Providing falsified qualification percentages, forged PDF resumes, or duplicate accounts may result in immediate disqualification or account suspension.'
      },
      {
        heading: '2. Recruitment & Assessment Decisions',
        text: 'Eligibility decisions are automatically computed from verified exam scores and declared academic aggregate percentages against role thresholds configured by administrators. Final shortlisting and onboarding remain subject to HR document verification.'
      },
      {
        heading: '3. Acceptable Conduct',
        text: 'Users must not attempt to bypass server-side exam timers, automate requests, probe restricted endpoints, or access accounts belonging to other candidates, HR officers, or administrators.'
      }
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: '1. Information We Collect',
        text: 'We collect registration details (full name, email, phone, academic qualification, aggregate percentage, passing year, preferred city) and uploaded PDF resumes strictly to administer online examinations and evaluate job applications.'
      },
      {
        heading: '2. Security & Access Controls',
        text: 'Passwords are protected with Bcrypt hashing, API requests use signed JWT Bearer tokens, and role-based access control restricts candidate records to authorized Admin and HR personnel. Key administrative and recruitment actions are recorded in audit logs.'
      },
      {
        heading: '3. Data Retention',
        text: 'Assessment results, eligibility records, and onboarding records are retained for recruitment auditing and compliance. Contact support@jobportalexam.com for profile update or account removal inquiries.'
      }
    ]
  },
  examRules: {
    title: 'Exam Rules & Disclaimer',
    sections: [
      {
        heading: '1. Server-Timed Examination Policy',
        text: 'Each online assessment runs on a strict server-tracked 15-minute timer with 10 multiple-choice questions. Answers are auto-saved during the attempt, and the session automatically closes when the server timer expires.'
      },
      {
        heading: '2. Automated Scoring & Eligibility Criteria',
        text: 'Submissions are graded immediately on the server. Programmer eligibility requires an exam score strictly greater than 8 / 10 and an academic aggregate above 75%. Data Entry Operator eligibility requires an exam score between 6 and 8 / 10 (inclusive) and an academic aggregate above 65%. Both conditions must be met.'
      },
      {
        heading: '3. Retakes & Disclaimer',
        text: 'Retakes are disabled by default unless explicitly permitted by an administrator. Technical interruptions or incomplete submissions are evaluated based on the last auto-saved answers recorded on the server.'
      }
    ]
  }
};

export const LandingPage = () => {
  const [activeLegalModal, setActiveLegalModal] = useState(null);

  useEffect(() => {
    if (!activeLegalModal) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveLegalModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLegalModal]);

  const modalContent = activeLegalModal ? LEGAL_MODALS[activeLegalModal] : null;

  return (
    <div className="landing-page" id="top">
      {/* Sticky Header */}
      <header className="landing-header">
        <div className="landing-container landing-header-inner">
          <a href="#top" className="landing-brand">
            <span className="landing-brand-badge">JP</span>
            <span className="landing-brand-text">Job Portal &amp; Exam System</span>
          </a>

          <nav className="landing-nav" aria-label="Primary Navigation">
            <a href="#overview" className="landing-nav-link">Overview</a>
            <a href="#eligibility" className="landing-nav-link">Eligibility</a>
            <a href="#how-it-works" className="landing-nav-link">How It Works</a>
            <a href="#portals" className="landing-nav-link">Portals</a>
            <a href="#contact" className="landing-nav-link">Contact</a>
          </nav>

          <div className="landing-header-actions">
            <Link to="/login" className="btn btn-outline">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section className="landing-hero">
          <div className="landing-container hero-grid">
            <div>
              <div className="section-eyebrow">
                <ShieldCheck size={15} />
                <span>Online Examination &amp; Recruitment</span>
              </div>
              <h1 className="hero-title">
                Modern Recruitment Powered by{' '}
                <span className="hero-title-accent">Online Assessment</span>
              </h1>
              <p className="hero-description">
                Candidates apply online, upload PDF resumes, and complete server-timed MCQ examinations
                evaluated automatically against configurable eligibility rules—while Admin and HR teams
                manage testing centres, shortlisting, and employee onboarding from one unified platform.
              </p>

              <div className="hero-cta-group">
                <Link to="/register" className="btn btn-primary hero-cta-btn">
                  <span>Register as Candidate</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-outline hero-cta-btn">
                  <span>Login to Portal</span>
                </Link>
              </div>

              <div className="hero-trust-row">
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} color="#10b981" />
                  Server-timed auto-graded exams
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} color="#10b981" />
                  Instant eligibility decisions
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={16} color="#10b981" />
                  Role-based Admin, HR &amp; Candidate access
                </span>
              </div>
            </div>

            <div className="hero-visual-card" aria-label="Platform Capabilities Summary">
              <div className="hero-visual-header">
                <div>
                  <div className="hero-visual-title">Platform Architecture</div>
                  <div style={{ fontSize: '0.8rem', color: '#93c5fd', marginTop: '2px' }}>
                    End-to-End Assessment &amp; Hiring Pipeline
                  </div>
                </div>
                <span className="hero-visual-pill">Live System</span>
              </div>

              <div className="hero-stats-grid">
                <div className="hero-stat-box">
                  <div className="hero-stat-icon">
                    <Layers size={19} />
                  </div>
                  <div className="hero-stat-label">3 Role-Based Portals</div>
                  <div className="hero-stat-desc">
                    Dedicated dashboards for Candidates, Admins, and HR officers.
                  </div>
                </div>

                <div className="hero-stat-box">
                  <div className="hero-stat-icon">
                    <Clock size={19} />
                  </div>
                  <div className="hero-stat-label">Server-Timed MCQ Exams</div>
                  <div className="hero-stat-desc">
                    15-minute, 10-question sessions with auto-saved answers and grading.
                  </div>
                </div>

                <div className="hero-stat-box">
                  <div className="hero-stat-icon">
                    <SlidersHorizontal size={19} />
                  </div>
                  <div className="hero-stat-label">Automated Eligibility Engine</div>
                  <div className="hero-stat-desc">
                    Evaluates both exam scores and academic percentage thresholds.
                  </div>
                </div>

                <div className="hero-stat-box">
                  <div className="hero-stat-icon">
                    <Database size={19} />
                  </div>
                  <div className="hero-stat-label">17-Table Relational Backend</div>
                  <div className="hero-stat-desc">
                    Normalized schema covering exams, centres, applications &amp; audits.
                  </div>
                </div>
              </div>

              <div className="hero-visual-footer">
                <span>JWT Auth &amp; Bcrypt Security</span>
                <span>FastAPI + React 19</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Platform Overview */}
        <section className="landing-section landing-section-alt" id="overview">
          <div className="landing-container">
            <div className="section-header">
              <div className="section-eyebrow">Platform Overview</div>
              <h2 className="section-title">Fair, Transparent, Score-Based Recruitment</h2>
              <p className="section-subtitle">
                Designed to replace slow manual screening with standardized online assessments,
                deterministic rule evaluation, and real-time visibility for every applicant and recruiter.
              </p>
            </div>

            <div className="overview-grid">
              <div className="overview-card">
                <div className="card-icon-wrap icon-blue">
                  <ClipboardCheck size={24} />
                </div>
                <h3>Objective Merit Screening</h3>
                <p>
                  Every candidate takes a standardized MCQ examination graded on the server,
                  eliminating manual bias and ensuring consistent evaluation across all applicants.
                </p>
              </div>

              <div className="overview-card">
                <div className="card-icon-wrap icon-sky">
                  <SlidersHorizontal size={24} />
                </div>
                <h3>Rule-Driven Qualification</h3>
                <p>
                  Upon exam submission, the eligibility engine automatically cross-checks exam
                  performance and academic aggregate percentages against each role&apos;s criteria.
                </p>
              </div>

              <div className="overview-card">
                <div className="card-icon-wrap icon-indigo">
                  <BellRing size={24} />
                </div>
                <h3>Real-Time Pipeline Tracking</h3>
                <p>
                  Candidates receive instant notifications and live status updates as applications
                  advance from initial submission through shortlisting and final selection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Open Roles & Automated Eligibility Criteria */}
        <section className="landing-section" id="eligibility">
          <div className="landing-container">
            <div className="section-header">
              <div className="section-eyebrow">Open Roles &amp; Criteria</div>
              <h2 className="section-title">Automated Eligibility Rules by Position</h2>
              <p className="section-subtitle">
                Configurable threshold rules are evaluated automatically when a candidate submits an
                online examination.
              </p>
            </div>

            <div className="eligibility-grid">
              <div className="role-card">
                <div className="role-card-top">
                  <div>
                    <div className="role-dept">Software Development</div>
                    <h3 className="role-title">Programmer</h3>
                  </div>
                  <span className="badge badge-primary">8 Openings</span>
                </div>
                <p className="role-desc">
                  Core software design, web application development, algorithms, and database programming.
                </p>
                <div className="rule-list">
                  <div className="rule-item">
                    <span className="rule-label">
                      <Award size={16} color="#1d4ed8" />
                      Minimum Exam Score
                    </span>
                    <span className="rule-value">&gt; 8 / 10</span>
                  </div>
                  <div className="rule-item">
                    <span className="rule-label">
                      <FileBarChart2 size={16} color="#1d4ed8" />
                      Academic Aggregate
                    </span>
                    <span className="rule-value">&gt; 75%</span>
                  </div>
                </div>
              </div>

              <div className="role-card">
                <div className="role-card-top">
                  <div>
                    <div className="role-dept">Operations &amp; Records</div>
                    <h3 className="role-title">Data Entry Operator</h3>
                  </div>
                  <span className="badge badge-success">12 Openings</span>
                </div>
                <p className="role-desc">
                  Digital data processing, verification, document digitization, and database record keeping.
                </p>
                <div className="rule-list">
                  <div className="rule-item">
                    <span className="rule-label">
                      <Award size={16} color="#1d4ed8" />
                      Exam Score Range
                    </span>
                    <span className="rule-value">6 – 8 / 10 (Inclusive)</span>
                  </div>
                  <div className="rule-item">
                    <span className="rule-label">
                      <FileBarChart2 size={16} color="#1d4ed8" />
                      Academic Aggregate
                    </span>
                    <span className="rule-value">&gt; 65%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="eligibility-note">
              <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
              <span>
                <strong>Qualification Rule:</strong> Both conditions (exam score and academic aggregate
                percentage) must be satisfied simultaneously for automatic eligibility qualification.
              </span>
            </div>
          </div>
        </section>

        {/* 4. How It Works */}
        <section className="landing-section landing-section-alt" id="how-it-works">
          <div className="landing-container">
            <div className="section-header">
              <div className="section-eyebrow">Workflow</div>
              <h2 className="section-title">How the Recruitment Pipeline Works</h2>
              <p className="section-subtitle">
                From candidate registration to final corporate onboarding in four structured stages.
              </p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <span className="step-number">1</span>
                <h3>Register &amp; Upload Resume</h3>
                <p>
                  Create a candidate account, enter your academic percentage and preferred exam city,
                  upload a PDF resume, and await Admin verification.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">2</span>
                <h3>Take the Online MCQ Exam</h3>
                <p>
                  Attempt the server-timed 15-minute, 10-question assessment with randomized questions
                  and automatic answer saving.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">3</span>
                <h3>Automatic Eligibility Evaluation</h3>
                <p>
                  On submission, the server grades your answers and evaluates both your exam score
                  and academic aggregate against job rules.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">4</span>
                <h3>HR Review &amp; Onboarding</h3>
                <p>
                  Qualified applicants are reviewed by HR and onboarded directly as confirmed
                  corporate employees.
                </p>
                <span className="pipeline-code">
                  APPLIED → ELIGIBLE → SHORTLISTED → SELECTED
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Key Platform Features */}
        <section className="landing-section" id="features">
          <div className="landing-container">
            <div className="section-header">
              <div className="section-eyebrow">Core Capabilities</div>
              <h2 className="section-title">Built for Secure Assessment &amp; Hiring</h2>
              <p className="section-subtitle">
                Every stage of examination delivery, evaluation, and recruitment administration is
                enforced on the server.
              </p>
            </div>

            <div className="features-grid">
              <div className="feature-card">
                <div className="card-icon-wrap icon-blue">
                  <Clock size={22} />
                </div>
                <h3>Server-Timed MCQ Exams &amp; Auto-Grading</h3>
                <p>
                  Server-enforced attempt timers, auto-saved candidate responses, and instant score
                  and pass/fail calculation upon submission.
                </p>
              </div>

              <div className="feature-card">
                <div className="card-icon-wrap icon-sky">
                  <SlidersHorizontal size={22} />
                </div>
                <h3>Configurable Eligibility Engine</h3>
                <p>
                  Role-specific minimum academic percentage and exam score bounds automatically tag
                  qualified candidates without manual spreadsheets.
                </p>
              </div>

              <div className="feature-card">
                <div className="card-icon-wrap icon-indigo">
                  <MapPin size={22} />
                </div>
                <h3>Testing Centres &amp; Seat Capacity</h3>
                <p>
                  Manage exam cities and physical testing hubs with seat allocation tracking across
                  regional centres.
                </p>
              </div>

              <div className="feature-card">
                <div className="card-icon-wrap icon-emerald">
                  <BellRing size={22} />
                </div>
                <h3>Real-Time Notifications &amp; Reports</h3>
                <p>
                  Instant alerts for registration approvals, exam scores, and recruitment updates
                  alongside detailed per-question result reports.
                </p>
              </div>

              <div className="feature-card">
                <div className="card-icon-wrap icon-blue">
                  <FileText size={22} />
                </div>
                <h3>PDF Resume Upload &amp; Profiles</h3>
                <p>
                  Structured candidate profiles capturing qualifications, specializations, passing
                  years, skills, and validated PDF resumes.
                </p>
              </div>

              <div className="feature-card">
                <div className="card-icon-wrap icon-indigo">
                  <Lock size={22} />
                </div>
                <h3>JWT Auth, Bcrypt &amp; Audit Logs</h3>
                <p>
                  Bcrypt password hashing, JWT Bearer authentication, strict role guards, and audit
                  trails for administrative actions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Three Role-Based Portals */}
        <section className="landing-section landing-section-alt" id="portals">
          <div className="landing-container">
            <div className="section-header">
              <div className="section-eyebrow">Role-Based Access</div>
              <h2 className="section-title">Three Dedicated Portals</h2>
              <p className="section-subtitle">
                Tailored workflows and permissions for candidates, system administrators, and HR
                recruitment officers.
              </p>
            </div>

            <div className="portals-grid">
              <div className="portal-card">
                <div className="portal-card-head">
                  <div className="card-icon-wrap icon-blue" style={{ marginBottom: 0 }}>
                    <UserCheck size={22} />
                  </div>
                  <h3>Candidate Portal</h3>
                </div>
                <ul className="portal-list">
                  <li>
                    <CheckCircle2 size={16} color="#2563eb" />
                    <span>Browse active job openings and eligibility rules</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#2563eb" />
                    <span>Manage academic profile and upload PDF resume</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#2563eb" />
                    <span>Take server-timed online MCQ exam attempts</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#2563eb" />
                    <span>View detailed result reports and application status</span>
                  </li>
                </ul>
              </div>

              <div className="portal-card">
                <div className="portal-card-head">
                  <div className="card-icon-wrap icon-indigo" style={{ marginBottom: 0 }}>
                    <ShieldCheck size={22} />
                  </div>
                  <h3>Admin Portal</h3>
                </div>
                <ul className="portal-list">
                  <li>
                    <CheckCircle2 size={16} color="#6366f1" />
                    <span>Verify and approve registered candidate accounts</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#6366f1" />
                    <span>Maintain MCQ question bank, exams, and schedules</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#6366f1" />
                    <span>Configure exam cities, testing centres, and capacities</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#6366f1" />
                    <span>Manage HR accounts and review full exam reports</span>
                  </li>
                </ul>
              </div>

              <div className="portal-card">
                <div className="portal-card-head">
                  <div className="card-icon-wrap icon-sky" style={{ marginBottom: 0 }}>
                    <Users size={22} />
                  </div>
                  <h3>HR Portal</h3>
                </div>
                <ul className="portal-list">
                  <li>
                    <CheckCircle2 size={16} color="#0284c7" />
                    <span>Review candidate profiles, resumes, and exam scores</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#0284c7" />
                    <span>Track automated eligibility evaluation decisions</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#0284c7" />
                    <span>Advance applicants through shortlisting and selection</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="#0284c7" />
                    <span>Onboard selected candidates into employee records</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Bottom Call-to-Action Banner */}
        <section className="cta-banner-section">
          <div className="landing-container">
            <div className="cta-banner">
              <div>
                <h2>Ready to Apply or Manage Recruitment?</h2>
                <p>
                  Create your candidate account in minutes to apply for open roles and take your
                  online assessment, or sign in to access your Admin or HR portal.
                </p>
              </div>
              <div className="cta-banner-actions">
                <Link to="/register" className="btn btn-cta-white hero-cta-btn">
                  <span>Register Now</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-cta-ghost hero-cta-btn">
                  <span>Login</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Dark Navy Footer */}
      <footer className="landing-footer" id="contact">
        <div className="landing-container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div>
              <div className="footer-brand-row">
                <span className="landing-brand-badge">JP</span>
                <span className="footer-brand-name">Job Portal &amp; Exam System</span>
              </div>
              <p className="footer-brand-desc">
                End-to-end online examination and recruitment platform combining server-timed MCQ
                assessments, automated eligibility rules, and role-based hiring workflows.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#top" className="footer-link">Home</a></li>
                <li><a href="#eligibility" className="footer-link">Eligibility Rules</a></li>
                <li><a href="#how-it-works" className="footer-link">How It Works</a></li>
                <li><Link to="/login" className="footer-link">Login</Link></li>
                <li><Link to="/register" className="footer-link">Register</Link></li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h4 className="footer-heading">Contact Us</h4>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <Mail size={16} />
                  <a href="mailto:afsal8133@gmail.com" className="footer-link">
                    afsal8133@gmail.com
                  </a>
                </li>
                <li className="footer-contact-item">
                  <Phone size={16} />
                  <span>+91 87543 55134</span>
                </li>
                <li className="footer-contact-item">
                  <Clock size={16} />
                  <span>Mon – Fri, 9:00 AM – 12:00 PM IST</span>
                </li>
                <li className="footer-contact-item">
                  <Building2 size={16} />
                  <span>Tech Park Campus, Recruitment &amp; Assessment Wing</span>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="footer-heading">Legal</h4>
              <ul className="footer-links">
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => setActiveLegalModal('terms')}
                  >
                    <Briefcase size={15} />
                    <span>Terms &amp; Conditions</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => setActiveLegalModal('privacy')}
                  >
                    <ShieldCheck size={15} />
                    <span>Privacy Policy</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => setActiveLegalModal('examRules')}
                  >
                    <ClipboardCheck size={15} />
                    <span>Exam Rules &amp; Disclaimer</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; 2026 Job Portal &amp; Exam System. All rights reserved.</span>
            <span>Automated Online Examination &amp; Recruitment Platform</span>
          </div>
        </div>
      </footer>

      {/* Accessible Legal Modal */}
      {modalContent && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setActiveLegalModal(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="legal-modal-header">
              <h3 id="legal-modal-title">{modalContent.title}</h3>
              <button
                type="button"
                className="legal-modal-close"
                aria-label="Close modal"
                onClick={() => setActiveLegalModal(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="legal-modal-body">
              {modalContent.sections.map((section) => (
                <div key={section.heading}>
                  <h4>{section.heading}</h4>
                  <p>{section.text}</p>
                </div>
              ))}
            </div>

            <div className="legal-modal-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setActiveLegalModal(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
