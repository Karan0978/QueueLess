# QueueLess — Smart Digital Queue Management System

QueueLess is a full-stack digital queue management system designed for hospitals and clinics. It allows patients to book appointments, receive queue tokens, track their queue position, and monitor estimated waiting time. Doctors and staff can manage appointments and call the next patient through a dedicated dashboard.

## 🚀 Live Demo

**Frontend:**
https://queueless-fronted.onrender.com

**Backend API:**
https://queueless-7mz3.onrender.com

## 📌 Features

### Patient Features

* User registration and login
* Secure password hashing
* Doctor selection and profiles
* Appointment booking
* Automatic token generation
* Multiple appointment support
* Digital queue tracking
* Queue position tracking
* People-before-you counter
* Estimated waiting time
* Appointment persistence after logout/login
* Appointment date validation

### Doctor/Staff Features

* Protected doctor/staff dashboard
* View upcoming appointments
* View today's appointments
* Call next patient
* Queue status management
* Appointment status flow:

  * `Waiting`
  * `Serving`
  * `Completed`

### System Features

* REST API architecture
* MongoDB database integration
* Protected routes
* Responsive React interface
* React Router navigation
* Production deployment
* MongoDB Atlas integration
* Frontend and backend deployed separately

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* React Router
* JavaScript
* HTML5
* CSS3

### Backend

* Node.js
* Express.js
* REST APIs
* CORS
* bcryptjs
* dotenv

### Database

* MongoDB
* MongoDB Atlas
* Mongoose

### Deployment & Tools

* Render
* GitHub
* Git

## 🏗️ Project Structure

```text
QueueLess/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Appointment.jsx
│   │   │   ├── Queue.jsx
│   │   │   └── DoctorDashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── models/
│   │   ├── User.js
│   │   └── Appointment.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🔄 How QueueLess Works

### Patient Flow

```text
Register
   ↓
Login
   ↓
Select Doctor
   ↓
Book Appointment
   ↓
Receive Token
   ↓
Track Queue
   ↓
Appointment Served
```

### Doctor/Staff Flow

```text
Login
   ↓
Doctor Dashboard
   ↓
View Appointments
   ↓
Call Next Patient
   ↓
Waiting → Serving
   ↓
Serving → Completed
```

## 🔐 Authentication

QueueLess uses user authentication with password hashing through `bcryptjs`.

Protected routes are used to prevent unauthorized users from accessing the doctor/staff dashboard.

## 🗄️ Database

MongoDB Atlas is used to store application data, including:

* User accounts
* Patient information
* Appointments
* Token numbers
* Appointment statuses

Mongoose is used to define schemas and communicate with MongoDB.

## 🌐 Deployment

QueueLess is deployed using Render.

### Frontend

React/Vite frontend:

https://queueless-fronted.onrender.com

### Backend

Node.js + Express backend:

https://queueless-7mz3.onrender.com

The frontend communicates with the deployed backend through REST APIs.

## 💻 Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/Karan0978/QueueLess.git
cd QueueLess
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Start frontend

```bash
npm run dev
```

### 4. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Do not upload real MongoDB credentials to GitHub.

### 6. Start backend

```bash
node server.js
```

## 🎯 Project Objective

The main objective of QueueLess is to reduce physical waiting lines in hospitals and clinics by providing patients with a digital queue system.

Instead of waiting physically, patients can:

* Book an appointment
* Receive a digital token
* Track their queue
* Check their approximate waiting time

This improves convenience for patients and helps doctors and staff manage queues more efficiently.

## 📈 Future Enhancements

Possible future improvements include:

* Real-time notifications
* Email/SMS appointment notifications
* Socket.IO based real-time queue updates
* Appointment cancellation
* Admin dashboard
* Doctor-specific schedules
* Queue analytics
* Appointment history
* Online consultation integration

## 👨‍💻 Developer

**Karan Sah**

B.Tech Computer Science & Engineering

### GitHub Repository

https://github.com/Karan0978/QueueLess

---

⭐ If you find this project useful, consider giving the repository a star.
