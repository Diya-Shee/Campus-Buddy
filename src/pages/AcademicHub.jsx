
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

function AcademicHub() {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('sathiTasks') || '[]'));
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    const updated = [...tasks, { id: Date.now(), title, deadline, completed: false }];
    setTasks(updated);
    localStorage.setItem('sathiTasks', JSON.stringify(updated));
    setTitle('');
    setDeadline('');
  };

  const removeTask = (id) => {
    const updated = tasks.filter(task => task.id !== id);
    setTasks(updated);
    localStorage.setItem('sathiTasks', JSON.stringify(updated));
  };

  const toggleTask = (id) => {
    const updated = tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task);
    setTasks(updated);
    localStorage.setItem('sathiTasks', JSON.stringify(updated));
  };

  return (
    <div className="student-page">
      <header className="student-header"><h2><GraduationCap/> SATHI</h2><Link to="/student">Dashboard</Link></header>
      <main className="student-main">
        <h1>Academic Hub</h1>
        <p>Organise your assignments and deadlines.</p>
        <form className="task-form" onSubmit={addTask}>
          <input placeholder="Assignment title" value={title} onChange={e => setTitle(e.target.value)} required/>
          <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} required/>
          <button type="submit"><Plus size={18}/> Add Assignment</button>
        </form>
        <div className="task-list">
          {tasks.map(task => (
            <article className="task-item" key={task.id}>
              <label><input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)}/><span className={task.completed ? 'task-done' : ''}>{task.title}</span></label>
              <span>{task.deadline}</span>
              <button onClick={() => removeTask(task.id)} aria-label="Delete"><Trash2 size={18}/></button>
            </article>
          ))}
          {tasks.length === 0 && <p>No assignments yet. Add your first assignment!</p>}
        </div>
      </main>
    </div>
  );
}

export default AcademicHub;
