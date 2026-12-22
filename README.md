# 🚀 HireSense AI – AI-Powered Resume Analyzer & Career Assistant

HireSense AI is an intelligent career assistance platform that helps job seekers analyze their resumes, identify skill gaps, evaluate job compatibility, and prepare for interviews using Artificial Intelligence.

Built with React, Node.js, Express.js, MongoDB, and Google Gemini AI.

## ✨ Features

### 🔐 User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.

### 📄 AI Resume Analyzer
- Upload PDF resumes.
- Extract resume content automatically.
- Analyze resumes using Google Gemini AI.
- Get an overall resume score.
- Identify technical skills and soft skills.
- Discover strengths, weaknesses, and missing skills.
- Receive AI-powered improvement suggestions.

### 🎯 Job Description Matching
- Compare resumes against job descriptions.
- Calculate job compatibility scores.
- Identify matched and missing skills.
- Receive personalized recommendations.

### 📚 AI Skill Roadmap
- Identify skill gaps.
- Generate personalized learning roadmaps.
- Get learning phases, tasks, and expected outcomes.

### 🧠 AI Interview Preparation
- Generate technical interview questions.
- Generate HR interview questions.
- Get experience-based questions.
- View suggested answers and difficulty levels.

### 💼 Job Application Tracker
- Add job applications.
- Track company names and job roles.
- Manage application statuses.
- Delete application records.

### 📊 Dashboard
- View total resumes analyzed.
- Track job applications.
- Monitor interview and selection counts.
- View career progress statistics.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- React Router DOM
- Axios
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Multer
- pdf-parse

**AI Integration**
- Google Gemini API

**Development Tools**
- Visual Studio Code
- Postman
- Git & GitHub

## 📁 Project Structure

```text
HireSense-AI/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ManiarasiM/HireSense.git
cd HireSense
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Modules

| Module | Endpoint |
|---|---|
| Authentication | `/api/auth` |
| User & Dashboard | `/api/users` |
| Resume Management | `/api/resumes` |
| Job Matching | `/api/job-match` |
| Skill Roadmap | `/api/skill-roadmap` |
| Interview Preparation | `/api/interview` |
| Job Applications | `/api/applications` |

Protected endpoints require a valid JWT token.

## 🔒 Security

- Password hashing with bcrypt.
- JWT-based protected routes.
- Environment variables for sensitive credentials.
- PDF upload size restrictions.
- User-specific resume and application access.

## 🎯 Project Objective

The main objective of HireSense AI is to simplify the job preparation process by combining resume analysis, AI-powered job matching, skill development, interview preparation, and application tracking in one platform.

## 👩‍💻 Developer

**Maniarasi M**

Software Developer | Java | JavaScript | React | Node.js | Backend Development

- GitHub: https://github.com/ManiarasiM
- Portfolio: https://maniarasim.github.io/maniarasi_portfolio/

---

⭐ If you find this project interesting, consider giving it a star!