import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, FileText, ClipboardCheck, Brain, MessageSquare } from 'lucide-react';

function CareerStudio() {
  return (
    <div className="career-page">
      <header className="student-header">
        <h2><GraduationCap /> SATHI</h2>
        <Link to="/student">Dashboard</Link>
      </header>
      <main className="career-main">
        <h1>Career Development</h1>
        <p>Build your skills, prepare for opportunities and take the next step in your career.</p>
        <div className="career-grid">
          <article><FileText/><h3>Resume Builder</h3><p>Create a professional resume.</p><button>Get Started</button></article>
          <article><ClipboardCheck/><h3>Resume Analyser</h3><p>Review your resume and find areas to improve.</p><button>Analyse Resume</button></article>
          <article><Brain/><h3>Aptitude Practice</h3><p>Test your logical and quantitative skills.</p><button>Start Quiz</button></article>
          <article><MessageSquare/><h3>Mock Interview</h3><p>Practise common interview questions.</p><button>Practise Now</button></article>
        </div>
      </main>
    </div>
  );
}

export default CareerStudio;