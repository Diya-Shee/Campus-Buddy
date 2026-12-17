
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen, Library, Bot, BriefcaseBusiness, UserRound, LogOut } from 'lucide-react';

function StudentDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('sathiCurrentUser') || '{}');

  const logout = () => {
    localStorage.removeItem('sathiCurrentUser');
    navigate('/login');
  };

  const modules = [
    { icon: GraduationCap, title: 'Academic Hub', desc: 'Manage assignments and deadlines', path: '/academic' },
    { icon: Library, title: 'Digital Library', desc: 'Explore study resources', path: '/library' },
    { icon: Bot, title: 'AI Study Buddy', desc: 'Your personal AI learning assistant', path: '/study-buddy' },
    { icon: BriefcaseBusiness, title: 'Career Studio', desc: 'Prepare for your future career', path: '/career' }
  ];

  return (
    <div className="student-page">
      <header className="student-header">
        <h2><GraduationCap /> SATHI</h2>
        <div><Link to="/profile"><UserRound size={18}/> Profile</Link><button onClick={logout}><LogOut size={18}/> Logout</button></div>
      </header>
      <main className="student-main">
        <section className="student-welcome">
          <span className="eyebrow">STUDENT WORKSPACE</span>
          <h1>Welcome back, {user.name || 'Student'}! 👋</h1>
          <p>Your journey towards learning and growth starts here.</p>
        </section>
        <section className="student-stats">
          <article><span>My Role</span><h2>Student</h2></article>
          <article><span>Learning Platform</span><h2>SATHI</h2></article>
          <article><span>Development</span><h2>Phase 1</h2></article>
        </section>
        <h2 className="student-section-title">Explore Your Workspace</h2>
        <div className="student-modules">
          {modules.map(({icon: Icon, title, desc, path}) => (
            <Link to={path} className="student-module" key={title}>
              <Icon size={27}/><h3>{title}</h3><p>{desc}</p><span>Explore →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;
