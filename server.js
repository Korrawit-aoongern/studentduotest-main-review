// Load environment
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Configuration from env
const ADMIN_SECRET_KEY = process.env.ADMIN_SECRET_KEY; // set in env or secrets manager
const DB_CONNECTION_STRING = process.env.DB_CONNECTION_STRING; // set in env or secrets manager

// CORS - use a whitelist driven by ALLOWED_ORIGINS env (comma-separated)
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean)
  : ['http://localhost:3000'];

const corsOptions = {
  origin: (origin, callback) => {
    // allow non-browser requests (curl, server-to-server) when origin is undefined
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) return callback(null, true);
    return callback(new Error('CORS policy: origin not allowed'), false);
  },
};

// Basic security middlewares
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());

// Simple rate limiter (adjust window and max as appropriate)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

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
