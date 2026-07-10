# 🏥 Hospital Appointment System

A full-stack Hospital Appointment System built using the MERN-style stack (React + Node.js + Express + MySQL). The application allows patients to register, log in securely, view doctors, and book appointments online.

## 🚀 Live Demo

### Frontend (Vercel)
https://hospital-appointment-system-project.vercel.app/
### Backend (Render)
https://hospital-appointment-system-project.onrender.com
## 📌 Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Password Encryption using bcrypt

### Patient
- Register/Login
- View Doctors
- Search Doctors
- Book Appointment
- View Dashboard

### Admin
- Add Doctor
- Update Doctor
- Delete Doctor

### Database
- MySQL Database
- Users Table
- Doctors Table
- Appointments Table

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- JWT
- bcrypt
- Express Validator

### Database
- MySQL (Railway)

### Deployment
- Vercel (Frontend)
- Render (Backend)
- Railway (Database)

---

## 📂 Project Structure

```
Hospital_Appointment_System
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Bandi-indhu-2006/Hospital-Appointment-System-Project.git
```

### Backend

```bash
cd server
npm install
npm start
```

### Frontend

```bash
cd client
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the server folder.

```
PORT=10000

DB_HOST=your_host
DB_PORT=your_port
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database

JWT_SECRET=your_secret_key
```

---

## API Endpoints

### Authentication

- POST `/register`
- POST `/login`

### Doctors

- GET `/doctors`
- POST `/doctors`
- PUT `/doctors/:id`
- DELETE `/doctors/:id`
- GET `/search`

### Appointments

- POST `/appointments`
- GET `/appointments`

---

## Future Improvements

- Doctor Login
- Email Notifications
- Online Payments
- Appointment Reminders
- Patient Medical History
- Responsive Dashboard

---

## Author

**Indhu Bandi**

GitHub:
https://github.com/Bandi-indhu-2006
Linkedin:
https://www.linkedin.com/in/indhu-bandi-9848in/


