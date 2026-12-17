
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, Library, Bot, BriefcaseBusiness, UserRound, Settings, LogOut, Sparkles } from 'lucide-react';

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('sathiCurrentUser');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><GraduationCap size={23}/></div>
        <div><h2>SATHI</h2><span>YOUR STUDENT COMPANION</span></div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>
      <nav className="sidebar-nav">
        <NavLink to="/" end className="nav-link"><LayoutDashboard size={19}/> Overview</NavLink>
        <NavLink to="/academic" className="nav-link"><GraduationCap size={19}/> Academic Hub</NavLink>
        <NavLink to="/library" className="nav-link"><Library size={19}/> Digital Library</NavLink>
        <NavLink to="/study-buddy" className="nav-link"><Bot size={19}/> AI Study Buddy</NavLink>
        <NavLink to="/career" className="nav-link"><BriefcaseBusiness size={19}/> Career Studio</NavLink>
      </nav>

      <div className="sidebar-label">ACCOUNT</div>
      <nav className="sidebar-nav">
        <NavLink to="/profile" className="nav-link"><UserRound size={19}/> My Profile</NavLink>
        <NavLink to="/settings" className="nav-link"><Settings size={19}/> Settings</NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <Sparkles size={20}/>
          <h4>Your growth journey</h4>
          <p>One platform. Endless possibilities.</p>
        </div>
        <button className="nav-link logout" onClick={logout}><LogOut size={19}/> Sign out</button>
      </div>
    </aside>
  );
}

export default Sidebar;
