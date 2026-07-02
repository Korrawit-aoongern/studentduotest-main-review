import React, { useState, useEffect } from 'react';
import RegisterForm from './components/RegisterForm';
import StudentList from './components/StudentList';
import './App.css';

const API_BASE = 'http://localhost:5000';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const res  = await fetch(`${API_BASE}/students`);
      const json = await res.json();
      setStudents(json.data);
    } catch (err) {
      setError('Failed to fetch students. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleRegister = async (formData) => {
    setError('');
    setSuccess('');
    try {
      const res  = await fetch(`${API_BASE}/register`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(formData),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.message || 'Registration failed.');
        return false;
      }

      setSuccess(`Student "${json.data.name}" registered successfully!`);
      fetchStudents();
      return true;
    } catch (err) {
      setError('Network error. Please try again.');
      return false;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 Student Registration System</h1>
        <p>Manage student enrollments easily</p>
      </header>

      <main className="app-main">
        <section className="card">
          <h2>Register New Student</h2>
          {error   && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
          <RegisterForm onRegister={handleRegister} />
        </section>

        <section className="card">
          <div className="list-header">
            <h2>All Students ({students.length})</h2>
            <button className="btn btn-secondary" onClick={fetchStudents}>↻ Refresh</button>
          </div>
          {loading ? <p className="loading">Loading...</p> : <StudentList students={students} />}
        </section>
      </main>
    </div>
  );
}

export default App;
