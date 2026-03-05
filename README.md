# Task Collaboration Portal

A simple collaboration platform where Admin assigns projects to Developers and Developers update progress which can be viewed by Clients.

## Tech Stack

Backend
- Node.js
- Express
- MySQL
- JWT Authentication

Frontend
- React (Vite)
- Axios
- Tailwind CSS

---

## Setup Instructions

### 1. Clone Repository

git clone https://github.com/nasimudheen-t/task-collaboration-portal.git

cd task-collaboration-portal

---

### 2. Setup Backend

cd backend

npm install

Configure database in config/db.js

Run backend

npm run dev

---

### 3. Setup Frontend

cd frontend

npm install

npm run dev

---

## Database Setup

Import the SQL dump:

backend/database/task_collaboration_portal.sql

using phpMyAdmin.

---

## Login Credentials

### Admin

Email: admin@test.com  
Password: admin123

### Developer

Email: dev@test.com  
Password: 123456

### Client

Email: client@test.com  
Password: 123456

---

## Features

- Role-based authentication
- Admin dashboard
- Developer dashboard
- Client dashboard
- Project assignment
- Status updates
- Progress notes
- Project filtering
- Dashboard statistics