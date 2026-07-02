# Student Registration System

A full-stack student registration app with a **Node.js/Express** backend and a **React** frontend.

## Project Structure

```
├── server.js          # Express API server
├── package.json       # Backend dependencies
└── frontend/          # React application
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── App.css
        ├── index.js
        └── components/
            ├── RegisterForm.js
            ├── RegisterForm.css
            ├── StudentList.js
            └── StudentList.css
```

## API Endpoints

| Method | Endpoint     | Description              |
|--------|--------------|--------------------------|
| GET    | `/students`  | Retrieve all students    |
| POST   | `/register`  | Register a new student   |

### POST `/register` — Request Body
```json
{
  "name":  "Jane Doe",
  "email": "jane@example.com",
  "major": "Computer Science",
  "year":  2
}
```

## Getting Started

### 1. Start the Backend
```bash
npm install
npm start          # or: npm run dev  (uses nodemon)
# Server runs on http://localhost:5000
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```
