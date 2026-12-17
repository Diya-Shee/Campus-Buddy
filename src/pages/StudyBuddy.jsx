import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Bot, Send, Sparkles, User } from 'lucide-react';

function StudyBuddy() {
  const [messages, setMessages] = useState([{ role:'bot', text:'Hi! 👋 I am your SATHI Study Buddy. Ask me about subjects, assignments, programming or exam preparation!' }]);
  const [question, setQuestion] = useState('');

  const sendMessage = (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    const q = question.trim();
    let answer = 'That is a great question! Break the topic into smaller concepts, understand the fundamentals and practise with examples. Keep learning!';

    if (q.toLowerCase().includes('python')) answer = 'Python is a beginner-friendly programming language. Start with variables, data types, loops, functions and then practise small programs.';
    else if (q.toLowerCase().includes('exam') || q.toLowerCase().includes('study')) answer = 'Here is a study tip: divide your syllabus into small topics, study for 25 minutes, take a 5-minute break and revise what you learned.';
    else if (q.toLowerCase().includes('react')) answer = 'React is a JavaScript library for building user interfaces. Start with components, JSX, props, state and hooks like useState and useEffect.';
    else if (q.toLowerCase().includes('database') || q.toLowerCase().includes('sql')) answer = 'Start with database fundamentals, tables, primary keys, foreign keys and SQL commands such as SELECT, INSERT, UPDATE and DELETE.';

    setMessages(prev => [...prev, { role:'user', text:q }, { role:'bot', text:answer }]);
    setQuestion('');
  };

  return (
    <div className="student-page">
      <header className="student-header"><h2><GraduationCap/> SATHI</h2><Link to="/student">Dashboard</Link></header>
      <main className="student-main">
        <span className="eyebrow"><Sparkles size={13}/> YOUR PERSONAL LEARNING ASSISTANT</span>
        <h1>AI Study Buddy</h1>
        <p>Learn, explore and improve your understanding.</p>
        <div className="chat-box">
          <div className="chat-heading"><Bot/><div><strong>SATHI Assistant</strong><small>Learning support · Demo mode</small></div></div>
          <div className="chat-messages">
            {messages.map((msg,i) => <div className={`chat-message ${msg.role}`} key={i}><span>{msg.role === 'bot' ? <Bot size={17}/> : <User size={17}/>}</span><p>{msg.text}</p></div>)}
          </div>
          <form className="chat-input" onSubmit={sendMessage}><input placeholder="Ask your study question..." value={question} onChange={e => setQuestion(e.target.value)}/><button type="submit"><Send size={18}/></button></form>
        </div>
      </main>
    </div>
  );
}

export default StudyBuddy;