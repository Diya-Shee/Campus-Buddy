
import { Bell, Search, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('sathiCurrentUser') || '{}');
  const name = user.name || 'Student';

  return (
    <header className="top-header">
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>Overview</strong>
      </div>
      <div className="header-actions">
        <div className="search-box">
          <Search size={17}/>
          <input type="text" placeholder="Search anything..."/>
          <kbd>⌘ K</kbd>
        </div>
        <button className="icon-button" aria-label="Notifications"><Bell size={19}/><span className="notification-dot"></span></button>
        <div className="user-profile" onClick={() => navigate('/profile')} style={{cursor:'pointer'}}>
          <div className="avatar">{name.slice(0,2).toUpperCase()}</div>
          <div className="user-info"><strong>{name}</strong><span>College Account</span></div>
          <ChevronDown size={16}/>
        </div>
      </div>
    </header>
  );
}

export default Header;
