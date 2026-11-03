
import {
  GraduationCap,
  Library,
  Bot,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Target,
  Users,
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FeatureCard from './components/FeatureCard';
import Roadmap from './components/Roadmap';

import './App.css';

const features = [
  {
    icon: GraduationCap,
    title: 'Academic Hub',
    description: 'Stay organised with assignments, deadlines and your academic activities.',
    color: 'purple',
    tag: 'PHASE 2',
  },
  {
    icon: Library,
    title: 'Digital Library',
    description: 'Discover books, notes, study materials and useful academic resources.',
    color: 'blue',
    tag: 'PHASE 2',
  },
  {
    icon: Bot,
    title: 'AI Study Buddy',
    description: 'Understand concepts, summarise PDFs and generate practice questions.',
    color: 'green',
    tag: 'PHASE 3',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Career Studio',
    description: 'Build your resume, practise aptitude and prepare for interviews.',
    color: 'orange',
    tag: 'PHASE 4',
  },
];

function App() {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Header />

        <section className="welcome-section">
          <div>
            <span className="eyebrow">YOUR PERSONAL STUDENT SPACE</span>
            <h1>Everything you need to <span>grow.</span></h1>
            <p>
              Manage your academics, learn smarter and prepare for your
              future — all from one platform.
            </p>
          </div>

          <div className="welcome-art">
            <div className="art-circle">
              <GraduationCap size={55} strokeWidth={1.4} />
              <Sparkles className="art-sparkle" size={23} />
            </div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><BookOpen size={20} /></div>
            <div>
              <span>Learning resources</span>
              <h2>One library</h2>
              <small>All your study materials together</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green"><Target size={20} /></div>
            <div>
              <span>Personal development</span>
              <h2>One goal</h2>
              <small>Learn, practise and improve</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange"><Users size={20} /></div>
            <div>
              <span>Student experience</span>
              <h2>All in one</h2>
              <small>Academic life meets career growth</small>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE THE ECOSYSTEM</span>
              <h2>One platform. Multiple possibilities.</h2>
              <p>Everything a college student needs to move forward.</p>
            </div>
            <button className="text-button">
              View all <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <Roadmap />

        <footer className="dashboard-footer">
          <span>© 2026 Campus-Buddy</span>
          <span>Built for students, designed for growth.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
