# PrepAI — AI-Powered Interview Preparation Platform

A full-stack Generative AI web platform built with **React.js**, **Node.js**, **Express.js**, **MongoDB**, and the **Google Gemini API** that analyzes a candidate's resume against a target job description and generates tailored interview preparation roadmaps and ATS-optimized PDF resumes.

## Features

- **JWT Authentication & Session Security:** Secure user registration, login, HTTP-only cookie management, and MongoDB token blacklisting on logout.
- **Resume Parsing:** Upload PDF resumes via `multer` and extract text server-side using `pdf-parse` (or provide a quick self-description).
- **Structured AI Interview Reports:** Uses the Google Gemini API (`@google/genai`) with **Zod** schema validation to generate:
  - Job-to-profile **Match Score**
  - **Technical Questions** with interviewer intention & model answers
  - **Behavioral Questions** with model answers
  - **Skill Gap Analysis** (low / medium / high severity)
  - **Day-by-Day Preparation Roadmap**
- **ATS-Friendly PDF Export:** Generates tailored resume HTML via Gemini and renders downloadable PDFs server-side using **Puppeteer**.

## Tech Stack

- **Frontend:** React 19, Vite, React Router, Axios, SCSS
- **Backend:** Node.js, Express 5, Mongoose (MongoDB), JWT, Multer, `pdf-parse`, Zod, Puppeteer
- **AI:** Google Gemini API (`@google/genai`)

## Getting Started

### 1. Backend Setup
```bash
cd Backend
npm install
cp .env.example .env
# Fill in MONGO_URI, JWT_SECRET, and GOOGLE_GENAI_API_KEY
npm run dev
```

### 2. Frontend Setup
```bash
cd Frontend
npm install
cp .env.example .env
npm run dev
```

## Author

**Sachin Sharma**  
B.E. Computer Science (2023–2027) | [LinkedIn](https://linkedin.com/in/sachin-ssharma)
