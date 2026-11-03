
import {
  LayoutDashboard,
  GraduationCap,
  Library,
  Bot,
  BriefcaseBusiness,
  UserRound,
  Settings,
  LogOut,
  Sparkles
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <GraduationCap size={23} />
        </div>
        <div>
          <h2>Campus-Buddy</h2>
          <span>YOUR STUDENT COMPANION</span>
        </div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        <a href="#" className="nav-link active">
          <LayoutDashboard size={19} />
          Overview
        </a>

        <a href="#" className="nav-link">
          <GraduationCap size={19} />
          Academic Hub
        </a>

        <a href="#" className="nav-link">
          <Library size={19} />
          Digital Library
        </a>

        <a href="#" className="nav-link">
          <Bot size={19} />
          AI Study Buddy
        </a>

        <a href="#" className="nav-link">
          <BriefcaseBusiness size={19} />
          Career Studio
        </a>
      </nav>

      <div className="sidebar-label">ACCOUNT</div>

      <nav className="sidebar-nav">
        <a href="#" className="nav-link">
          <UserRound size={19} />
          My Profile
        </a>

        <a href="#" className="nav-link">
          <Settings size={19} />
          Settings
        </a>
      </nav>

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <Sparkles size={20} />
          <h4>Your growth journey</h4>
          <p>One platform. Endless possibilities.</p>
        </div>

        <a href="#" className="nav-link logout">
          <LogOut size={19} />
          Sign out
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
