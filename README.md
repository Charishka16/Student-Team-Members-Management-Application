# TEAM BLUE — Student Team Members Management Application

**Course:** 21CSS301T – Full Stack Development  
**Year/Sem:** III Year / VI Sem | Academic Year: 2024-25 (Even)  
**Assessment:** CLAT-2 (Online Assessment)

---

## 📋 Project Description

A full-stack web application to manage student team members. Built with the MERN stack — React.js on the frontend and Node.js + Express + MongoDB on the backend.

### Features
- 🏠 **Home Page** — Team introduction with navigation
- ➕ **Add Member** — Form to add team members with photo upload
- 👥 **View Members** — Card grid of all team members
- 👤 **Member Details** — Full profile page per member

---

## 🛠️ Tech Stack

| Layer     | Technology           |
|-----------|----------------------|
| Frontend  | React.js, React Router, Axios |
| Backend   | Node.js, Express.js  |
| Database  | MongoDB              |
| File Upload | Multer             |
| Tools     | VS Code, MongoDB Compass |

---

## 📁 Project Structure

```
TEAM-BLUE/
├── backend/
│   ├── models/
│   │   └── Member.js
│   ├── routes/
│   │   └── memberRoutes.js
│   ├── uploads/          ← Profile images stored here
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Navbar.css
│   │   ├── pages/
│   │   │   ├── HomePage.js / .css
│   │   │   ├── AddMemberPage.js / .css
│   │   │   ├── ViewMembersPage.js / .css
│   │   │   └── MemberDetailsPage.js / .css
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally on port 27017)
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/TEAM-BLUE.git
cd TEAM-BLUE
```

### 2. Setup Backend
```bash
cd backend
npm install
npm start
```
> Backend runs on: `http://localhost:5000`

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```
> Frontend runs on: `http://localhost:3000`

### 4. Start MongoDB
Make sure MongoDB is running:
```bash
mongod
```

---

## 🔌 API Endpoints

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| GET    | `/api/members`       | Get all team members     |
| POST   | `/api/members`       | Add a new team member    |
| GET    | `/api/members/:id`   | Get member by ID         |
| DELETE | `/api/members/:id`   | Delete member by ID      |

### Test in Browser
- **All members:** `http://localhost:5000/api/members`
- **Single member:** `http://localhost:5000/api/members/<member_id>`

---

## 🚀 How to Run the App

1. Start MongoDB service
2. Run backend: `cd backend && npm start`
3. Run frontend: `cd frontend && npm start`
4. Open browser: `http://localhost:3000`

---

## 👨‍💻 Team Members

| Name | Roll Number | Role |
|------|-------------|------|
| (Add team members here) | | |
