
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Bot, BriefcaseBusiness, ArrowRight, Sparkles } from 'lucide-react';

function Landing() {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <h2><GraduationCap /> SATHI</h2>
        <div><Link to="/login">Login</Link><Link to="/register" className="nav-cta">Get Started</Link></div>
      </nav>
      <section className="landing-hero">
        <span className="eyebrow"><Sparkles size={15}/> YOUR SMART COLLEGE COMPANION</span>
        <h1>Your college journey,<br/><span>made smarter.</span></h1>
        <p>Learn smarter, stay organised and prepare for your future with one intelligent student platform.</p>
        <Link to="/register" className="hero-cta">Get Started <ArrowRight size={18}/></Link>
        <div className="landing-note">One platform. Every step of your college journey.</div>
      </section>
      <section className="landing-features">
        <h2>Everything a student needs.</h2>
        <div className="landing-grid">
          <article><BookOpen/><h3>Academic Hub</h3><p>Organise assignments and deadlines.</p></article>
          <article><GraduationCap/><h3>Digital Library</h3><p>Keep your learning resources together.</p></article>
          <article><Bot/><h3>AI Study Buddy</h3><p>Learn with personalised AI assistance.</p></article>
          <article><BriefcaseBusiness/><h3>Career Studio</h3><p>Prepare for your professional future.</p></article>
        </div>
      </section>
      <footer>© 2026 SATHI · Your Smart College Companion</footer>
    </div>
  );
}

export default Landing;
