
import React, { useState, useEffect } from "react";
import {
  BookOpen, ClipboardList, Clock, CheckCircle,
  Plus, Search, Trash2, Edit, Download, Upload,
  FileText, CalendarDays, Library, File, X
} from "lucide-react";
import "../App.css";

function AcademicHub() {
  const [tab, setTab] = useState("assignments");

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sathiTasks")) || [];
    } catch {
      return [];
    }
  });

  const [materials, setMaterials] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sathiLibrary")) || [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("sathiTasks", JSON.stringify(tasks));
    } catch {
      alert("Storage is full. Please remove some data.");
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem("sathiLibrary", JSON.stringify(materials));
    } catch {
      alert("Storage is full. Please remove some files.");
    }
  }, [materials]);

  const clearForm = () => {
    setTitle("");
    setSubject("");
    setDeadline("");
    setDescription("");
    setEditing(null);
    setShowForm(false);
  };

  const saveTask = (e) => {
    e.preventDefault();

    const task = {
      id: editing ?? Date.now(),
      title,
      subject,
      deadline,
      description,
      completed: editing
        ? tasks.find(t => t.id === editing)?.completed || false
        : false
    };

    if (editing) {
      setTasks(prev => prev.map(t => t.id === editing ? task : t));
    } else {
      setTasks(prev => [...prev, task]);
    }

    clearForm();
  };

  const editTask = (task) => {
    setTitle(task.title);
    setSubject(task.subject);
    setDeadline(task.deadline);
    setDescription(task.description || "");
    setEditing(task.id);
    setShowForm(true);
  };

  const deleteTask = (id) => {
    if (window.confirm("Delete this assignment?")) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const today = new Date().toISOString().slice(0, 10);
  const pending = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);
  const overdue = pending.filter(t => t.deadline < today);

  const handleUpload = (e) => {
    Array.from(e.target.files || []).forEach(file => {
      if (file.size > 1024 * 1024) {
        alert("Please upload files smaller than 1 MB.");
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        setMaterials(prev => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            name: file.name,
            size: file.size,
            data: reader.result
          }
        ]);
      };

      reader.readAsDataURL(file);
    });

    e.target.value = "";
  };

  const downloadFile = (file) => {
    const a = document.createElement("a");
    a.href = file.data;
    a.download = file.name;
    a.click();
  };

  const filteredTasks = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="academic-page">

      <header className="academic-header">
        <div className="academic-brand">
          <BookOpen size={25}/>
          <h2>SATHI</h2>
        </div>
        <a href="/student-dashboard">Dashboard</a>
      </header>

      <main className="academic-container">

        <div className="academic-heading">
          <span>PHASE 02 • ACADEMIC MANAGEMENT</span>
          <h1>Academic Hub</h1>
          <p>Organise your assignments, deadlines and study resources.</p>
        </div>

        <div className="academic-stats">

          <div className="stat-card">
            <ClipboardList/>
            <div><h3>{tasks.length}</h3><p>Total Assignments</p></div>
          </div>

          <div className="stat-card">
            <Clock/>
            <div><h3>{pending.length}</h3><p>Pending</p></div>
          </div>

          <div className="stat-card">
            <CheckCircle/>
            <div><h3>{completed.length}</h3><p>Completed</p></div>
          </div>

          <div className="stat-card">
            <Clock/>
            <div><h3>{overdue.length}</h3><p>Overdue</p></div>
          </div>

        </div>

        <div className="academic-tabs">
          <button
            className={tab === "assignments" ? "active" : ""}
            onClick={() => setTab("assignments")}
          >
            <ClipboardList size={18}/> Assignments
          </button>

          <button
            className={tab === "library" ? "active" : ""}
            onClick={() => setTab("library")}
          >
            <Library size={18}/> Digital Library
          </button>
        </div>

        {tab === "assignments" && (
          <section className="academic-section">

            <div className="section-heading">
              <div>
                <h2>Assignment Management</h2>
                <p>Add and manage your academic assignments.</p>
              </div>

              <button className="primary-btn" onClick={() => {
                clearForm();
                setShowForm(true);
              }}>
                <Plus size={18}/> Add Assignment
              </button>
            </div>

            {showForm && (
              <form className="assignment-form" onSubmit={saveTask}>
                <div className="form-title">
                  <h3>{editing ? "Edit Assignment" : "New Assignment"}</h3>
                  <button type="button" onClick={clearForm}><X/></button>
                </div>

                <label>Assignment Title</label>
                <input
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Enter assignment title"
                  required
                />

                <label>Subject</label>
                <input
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  placeholder="Enter subject"
                  required
                />

                <label>Deadline</label>
                <input
                  type="date"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                  required
                />

                <label>Description</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Enter description"
                />

                <button className="primary-btn" type="submit">
                  {editing ? "Update Assignment" : "Save Assignment"}
                </button>
              </form>
            )}

            <div className="search-box">
              <Search size={19}/>
              <input
                placeholder="Search assignments..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="assignment-list">
              {filteredTasks.length === 0 ? (
                <div className="empty-state">
                  <ClipboardList size={40}/>
                  <h3>No assignments yet</h3>
                  <p>Add your first assignment to get started!</p>
                </div>
              ) : (
                filteredTasks.map(task => (
                  <div className="assignment-card" key={task.id}>
                    <div>
                      <h3>{task.title}</h3>
                      <p>{task.subject}</p>
                      <p>{task.description}</p>
                      <small>
                        <CalendarDays size={14}/>
                        {" "}Deadline: {task.deadline}
                      </small>
                      <span className={
                        task.completed ? "completed" :
                        task.deadline < today ? "overdue" : "pending"
                      }>
                        {task.completed ? "Completed" :
                         task.deadline < today ? "Overdue" : "Pending"}
                      </span>
                    </div>

                    <div className="task-buttons">
                      <button onClick={() => toggleTask(task.id)}
                        title="Change status"><CheckCircle/></button>
                      <button onClick={() => editTask(task)}
                        title="Edit"><Edit/></button>
                      <button onClick={() => deleteTask(task.id)}
                        title="Delete"><Trash2/></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {tab === "library" && (
          <section className="academic-section">
            <div className="section-heading">
              <div>
                <h2>Digital Library</h2>
                <p>Upload and download your study materials.</p>
              </div>

              <label className="primary-btn upload-btn">
                <Upload size={18}/> Upload Material
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png"
                  multiple
                  hidden
                  onChange={handleUpload}
                />
              </label>
            </div>

            <div className="library-count">
              <BookOpen/>
              <h3>{materials.length} Study Materials</h3>
            </div>

            <div className="library-grid">
              {materials.length === 0 ? (
                <div className="empty-state">
                  <Library size={40}/>
                  <h3>Your library is empty</h3>
                  <p>Upload your first study material!</p>
                </div>
              ) : (
                materials.map(file => (
                  <div className="material-card" key={file.id}>
                    <FileText size={35}/>
                    <h3>{file.name}</h3>
                    <p>{(file.size / 1024).toFixed(1)} KB</p>

                    <button onClick={() => downloadFile(file)}>
                      <Download size={17}/> Download
                    </button>

                    <button onClick={() => {
                      if (window.confirm("Delete this material?")) {
                        setMaterials(prev => prev.filter(
                          f => f.id !== file.id
                        ));
                      }
                    }}>
                      <Trash2 size={17}/> Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

      </main>

      <footer className="academic-footer">
        © 2026 SATHI | Academic Management System
      </footer>

    </div>
  );
}

export default AcademicHub;
