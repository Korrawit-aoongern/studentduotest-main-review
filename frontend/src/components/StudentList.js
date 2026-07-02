import React from 'react';
import './StudentList.css';

const YEAR_LABELS = { 1: '1st Year', 2: '2nd Year', 3: '3rd Year', 4: '4th Year' };

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty">No students registered yet.</p>;
  }

  return (
    <div className="student-table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Major</th>
            <th>Year</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td><a href={`mailto:${s.email}`}>{s.email}</a></td>
              <td>{s.major}</td>
              <td><span className="badge">{YEAR_LABELS[s.year] || `Year ${s.year}`}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
