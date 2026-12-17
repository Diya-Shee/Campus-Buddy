
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Profile() {
  const user = JSON.parse(localStorage.getItem('sathiCurrentUser') || '{}');
  const [form, setForm] = useState({ name: user.name || '', email: user.email || '', course: user.course || '' });

  const saveProfile = (e) => {
    e.preventDefault();
    const updated = { ...user, ...form };
    const users = JSON.parse(localStorage.getItem('sathiUsers') || '[]');
    localStorage.setItem('sathiUsers', JSON.stringify(users.map(u => u.email === user.email ? updated : u)));
    localStorage.setItem('sathiCurrentUser', JSON.stringify(updated));
    alert('Profile updated successfully!');
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={saveProfile}>
        <h1>My <span>Profile</span></h1>
        <p>Manage your student information</p>
        <input placeholder="Full Name" required value={form.name} onChange={e => setForm({...form, name:e.target.value})}/>
        <input type="email" placeholder="Email" disabled value={form.email}/>
        <input placeholder="Course / Department" required value={form.course} onChange={e => setForm({...form, course:e.target.value})}/>
        <button type="submit">Save Changes</button>
        <Link to="/student">Back to Dashboard</Link>
      </form>
    </div>
  );
}

export default Profile;
