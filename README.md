#  Healthcare SaaS Frontend

A B2B Healthcare SaaS UI application built using React, Redux, and Firebase Authentication.  
This project demonstrates real-world frontend architecture, state management, and authentication handling.

---

##  Features

###  Authentication
- Firebase Email/Password Login & Register
- Persistent authentication using Firebase
- Protected routes with session handling

###  Dashboard
- Overview of total patients
- Active and recovered cases
- Clean UI with stat cards

###  Analytics
- Real-time patient statistics
- Dynamic data from Redux store

###  Patient Management
- Grid View & List View
- Toggle between views
- Responsive UI design

###  Notifications
- Browser notifications using Service Worker
- Triggered on login, register, and patient load

###  State Management
- Redux Toolkit used for global state
- Efficient data flow across modules

---

##  Tech Stack

- React (Vite)
- Redux Toolkit
- Firebase Authentication
- React Router DOM
- Service Worker (Notifications)

---

##  Project Structure


src/
├── app/
│ └── store.js
├── components/
│ └── Navbar.jsx
├── pages/
│ ├── Login.jsx
│ ├── Dashboard.jsx
│ ├── Analytics.jsx
│ └── Patients.jsx
├── features/
│ ├── authSlice.js
│ └── patientSlice.js
├── services/
│ ├── firebase.js
│ └── ProtectedRoute.jsx
├── utils/
│ ├── notification.js
│ └── mockData.js
├── App.jsx
└── main.jsx


---

##  Setup Instructions

### 1️ Clone the repository
```bash
git clone https://github.com/your-username/healthcare-saas.git
2️ Navigate to project folder
cd healthcare-saas
3️ Install dependencies
npm install
4️ Run the project
npm run dev
 Firebase Setup
Create a Firebase project
Enable Email/Password Authentication
Replace config in:
src/services/firebase.js
 Live Demo

 (Add your deployed link here)

 Notes
Authentication persistence handled using onAuthStateChanged
Clean and scalable folder structure
Fully responsive UI
 Author

Nikhil Kohli


---

#  WHAT YOU SHOULD DO NOW

### 1. Replace:
```md
https://github.com/nikhilko-07/B2B-Healthcare-SaaS-UI-application
 with your actual repo link

2. Add Live Link

After deploy:

##  Live Demo
https://b2-b-healthcare-saa-s-ui-applicatio.vercel.app/
