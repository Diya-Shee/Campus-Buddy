import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, UserRound, Mail, Lock, BookOpen, ArrowRight } from 'lucide-react';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', course: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('sathiUsers') || '[]');
    if (users.some(user => user.email === form.email)) return alert('Email already registered!');
    users.push(form);
    localStorage.setItem('sathiUsers', JSON.stringify(users));
    alert('Account created successfully!');
    navigate('/login');
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-logo"><GraduationCap size={30}/></div>
        <h1>Create Your <span>Account</span></h1>
        <p>Join SATHI and make your college journey smarter.</p>
        <label>Full Name</label>
        <div className="auth-input"><UserRound size={18}/><input placeholder="Your full name" value={form.name} onChange={e => setForm({...form,name:e.target.value})} required/></div>
        <label>Email Address</label>
        <div className="auth-input"><Mail size={18}/><input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form,email:e.target.value})} required/></div>
        <label>Password</label>
        <div className="auth-input"><Lock size={18}/><input type="password" placeholder="Minimum 6 characters" minLength="6" value={form.password} onChange={e => setForm({...form,password:e.target.value})} required/></div>
        <label>Course / Department</label>
        <div className="auth-input"><BookOpen size={18}/><input placeholder="e.g. BCA" value={form.course} onChange={e => setForm({...form,course:e.target.value})} required/></div>
        <button type="submit">Create Account <ArrowRight size={17}/></button>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign In</Link></p>
        <Link className="auth-home" to="/">← Back to Home</Link>
      </form>
    </div>
  );
}

export default Register;