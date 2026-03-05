# 🎓 MyGuru – Course Management System

> A modern learning platform where instructors share knowledge and students learn efficiently.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

---

## 📌 About

**MyGuru** is a modern Course Management System (CMS) that allows instructors to create and manage courses while students can enroll, watch lessons, and track their learning progress.

Built using **React** (Frontend) and **Django REST Framework** (Backend) with **JWT Authentication**.

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Role-based access (Student / Instructor)

### 👨‍🏫 Instructor Features
- Create new courses
- Update course details
- Delete their own courses
- Add lessons to courses
- Edit and delete lessons
- Manage lesson order

### 🎓 Student Features
- View all available courses
- Enroll in courses
- Watch lesson videos
- Track course progress
- View completed lessons

### 📊 Progress Tracking
- Shows completed lessons
- Shows total lessons
- Displays course completion percentage
- Visual progress indicator *(speedometer-style progress)*

---

## 🛠️ Technologies Used

### Frontend
| Technology | Purpose |
|---|---|
| React | UI Framework |
| Tailwind CSS | Styling |
| React Router | Navigation |
| Axios | API Requests |

### Backend
| Technology | Purpose |
|---|---|
| Django | Backend Framework |
| Django REST Framework | REST API |
| Simple JWT | Authentication |

### Database
- **SQLite** *(Development)*
- **PostgreSQL** *(Production)*

---

## 📁 Project Structure

### Frontend
```
frontend/
│
├── components/
├── pages/
├── contexts/
├── utils/
└── App.jsx
```

### Backend
```
cms/
│
├── api/
├── cms/
└── manage.py
```

---

## 🧩 Main Modules

| Module | Description |
|---|---|
| **User Module** | Handles registration, login, authentication and role management |
| **Course Module** | Allows instructors to create and manage courses |
| **Lesson Module** | Lessons are added under courses and returned in the correct order |
| **Enrollment Module** | Students can enroll in courses; duplicate enrollments are prevented |
| **Progress Module** | Tracks student progress based on completed lessons |

---

## 🔌 API Features

- ✅ JWT Authentication
- ✅ Protected Routes
- ✅ Course CRUD Operations
- ✅ Lesson CRUD Operations
- ✅ Enrollment System
- ✅ Progress Tracking

---

## 🚀 Installation

### Backend Setup

```bash
git clone https://github.com/sadhon001/myguru.git
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔮 Future Improvements

- [ ] Course rating system
- [ ] Certificate generation
- [ ] Quiz system
- [ ] Instructor dashboard analytics
- [ ] Payment integration

---

## 👨‍💻 Author

**Sadhon Kumar Dev**

[![GitHub](https://img.shields.io/badge/GitHub-sadhon001-181717?style=for-the-badge&logo=github)](https://github.com/sadhon001)

---

## 🎯 Project Goal

The goal of **MyGuru** is to provide a simple and effective learning platform where instructors can share knowledge and students can learn efficiently while tracking their progress.

---

<p align="center">Made with ❤️ by <a href="https://github.com/sadhon001">Sadhon Kumar Dev</a></p>
