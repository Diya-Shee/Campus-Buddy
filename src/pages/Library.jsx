import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Upload, FileText, Trash2 } from 'lucide-react';

function Library() {
  const [files, setFiles] = useState(() => JSON.parse(localStorage.getItem('sathiFiles') || '[]'));

  const uploadFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const updated = [...files, { id: Date.now(), name: file.name, size: (file.size / 1024).toFixed(1) + ' KB' }];
    setFiles(updated);
    localStorage.setItem('sathiFiles', JSON.stringify(updated));
    e.target.value = '';
  };

  const removeFile = (id) => {
    const updated = files.filter(file => file.id !== id);
    setFiles(updated);
    localStorage.setItem('sathiFiles', JSON.stringify(updated));
  };

  return (
    <div className="student-page">
      <header className="student-header">
        <h2><GraduationCap /> SATHI</h2>
        <Link to="/student">Dashboard</Link>
      </header>
      <main className="student-main">
        <h1>Digital Library</h1>
        <p>Keep your study resources organised in one place.</p>
        <label className="upload-box">
          <Upload size={24}/>
          <strong>Upload Study Material</strong>
          <span>Choose PDF, DOC, PPT or image files</span>
          <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png" onChange={uploadFile}/>
        </label>
        <h2 className="student-section-title">My Resources ({files.length})</h2>
        <div className="task-list">
          {files.map(file => (
            <article className="task-item" key={file.id}>
              <FileText/>
              <div><strong>{file.name}</strong><small>{file.size}</small></div>
              <button onClick={() => removeFile(file.id)}><Trash2 size={18}/></button>
            </article>
          ))}
          {files.length === 0 && <p>No resources uploaded yet.</p>}
        </div>
      </main>
    </div>
  );
}

export default Library;