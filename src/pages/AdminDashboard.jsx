
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Users, UserRound, LogOut } from 'lucide-react';

function AdminDashboard() {
  const navigate = useNavigate();
  const users = JSON.parse(localStorage.getItem('sathiUsers') || '[]');

  const logout = () => {
    localStorage.removeItem('sathiCurrentUser');
    navigate('/login');
  };

  return (
    <div className="student-page">
      <header className="student-header">
        <h2><GraduationCap /> SATHI Admin</h2>
        <button onClick={logout}><LogOut size={18}/> Logout</button>
      </header>
      <main className="student-main">
        <section className="student-welcome">
          <span className="eyebrow">ADMINISTRATION</span>
          <h1>Admin Dashboard</h1>
          <p>Manage and monitor the SATHI student platform.</p>
        </section>
        <section className="student-stats">
          <article><Users/><span>Total Registered Students</span><h2>{users.length}</h2></article>
          <article><GraduationCap/><span>Platform</span><h2>SATHI</h2></article>
          <article><UserRound/><span>Active Module</span><h2>Phase 1</h2></article>
        </section>
        <h2 className="student-section-title">Registered Students</h2>
        <div className="admin-table">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Course</th></tr></thead>
            <tbody>
              {users.map((user, i) => <tr key={i}><td>{user.name}</td><td>{user.email}</td><td>{user.course}</td></tr>)}
              {users.length === 0 && <tr><td colSpan="3">No students registered yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
