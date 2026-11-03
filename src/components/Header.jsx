
import { Bell, Search, ChevronDown } from 'lucide-react';

function Header() {
  return (
    <header className="top-header">
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>Overview</strong>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={17} />
          <input type="text" placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </div>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">
          <div className="avatar">DS</div>
          <div className="user-info">
            <strong>Student</strong>
            <span>College Account</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Header;
