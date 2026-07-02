import React, { useState } from 'react';
import './RegisterForm.css';

const INITIAL = { name: '', email: '', major: '', year: '' };

function RegisterForm({ onRegister }) {
  const [form, setForm]             = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = await onRegister(form);
    if (ok) setForm(INITIAL);
    setSubmitting(false);
  };

  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name" name="name" type="text"
            placeholder="e.g. Jane Doe"
            value={form.name} onChange={handleChange} required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email" name="email" type="email"
            placeholder="e.g. jane@example.com"
            value={form.email} onChange={handleChange} required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="major">Major</label>
          <input
            id="major" name="major" type="text"
            placeholder="e.g. Computer Science"
            value={form.major} onChange={handleChange} required
          />
        </div>
        <div className="form-group">
          <label htmlFor="year">Year</label>
          <select id="year" name="year" value={form.year} onChange={handleChange} required>
            <option value="">Select year</option>
            <option value="1">Year 1</option>
            <option value="2">Year 2</option>
            <option value="3">Year 3</option>
            <option value="4">Year 4</option>
          </select>
        </div>
      </div>

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? 'Registering...' : '+ Register Student'}
      </button>
    </form>
  );
}

export default RegisterForm;
