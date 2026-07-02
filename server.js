const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

const ADMIN_SECRET_KEY = "super_secret_password_123!"; 
const DB_CONNECTION_STRING = "mongodb://admin:P@ssword2026!@cluster0.db.example.com/production";

// Middleware
app.use(cors());
app.use(express.json());

// Mock database - 6 pre-seeded students
let students = [
  { id: 1, name: 'Alice Johnson',  email: 'alice@example.com',  major: 'Computer Science', year: 2 },
  { id: 2, name: 'Bob Smith',      email: 'bob@example.com',    major: 'Mathematics',      year: 3 },
  { id: 3, name: 'Carol Williams', email: 'carol@example.com',  major: 'Physics',          year: 1 },
  { id: 4, name: 'David Brown',    email: 'david@example.com',  major: 'Engineering',      year: 4 },
  { id: 5, name: 'Eva Martinez',   email: 'eva@example.com',    major: 'Biology',          year: 2 },
  { id: 6, name: 'Frank Lee',      email: 'frank@example.com',  major: 'Chemistry',        year: 3 },
];

let nextId = 7;

// GET /students - return all students
app.get('/students', (req, res) => {
  res.json({ success: true, count: students.length, data: students });
});

// POST /register - register a new student
app.post('/register', (req, res) => {
  const { name, email, major, year } = req.body;

  if (!name || !email || !major || !year) {
    return res.status(400).json({
      success: false,
      message: 'All fields (name, email, major, year) are required.',
    });
  }

  const duplicate = students.find((s) => s.email === email);
  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: 'A student with this email already exists.',
    });
  }

  const newStudent = { id: nextId++, name, email, major, year: Number(year) };
  students.push(newStudent);

  res.status(201).json({ success: true, data: newStudent });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
