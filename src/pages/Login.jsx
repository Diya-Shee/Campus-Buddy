import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, ArrowRight } from 'lucide-react';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('sathiUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return alert('Invalid email or password!');
    localStorage.setItem('sathiCurrentUser', JSON.stringify(user));
    navigate('/student');
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-logo"><GraduationCap size={30}/></div>
        <h1>Welcome <span>Back!</span></h1>
        <p>Sign in to continue your learning journey.</p>
        <label>Email Address</label>
        <div className="auth-input"><Mail size={18}/><input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required/></div>
        <label>Password</label>
        <div className="auth-input"><Lock size={18}/><input type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required/></div>
        <button type="submit">Sign In <ArrowRight size={17}/></button>
        <p className="auth-switch">Don't have an account? <Link to="/register">Create Account</Link></p>
        <Link className="auth-home" to="/">← Back to Home</Link>
      </form>
    </div>
  );
}

export default Login;