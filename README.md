# MERN Role-Based Task Manager

This project is a scalable REST API with authentication and role-based access control, along with a minimal React frontend to interact with the APIs. It demonstrates backend API design, secure authentication, and frontend integration using the MERN stack.

---

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcrypt (Password Hashing)

### Frontend
- React.js (Vite)
- Axios
- React Router

---

## Features

### Authentication
- User Registration
- User Login
- Password hashing using bcrypt
- JWT-based authentication

### Role-Based Access
- Default role: User
- Admin role support

### Task Management
- Create Task
- View Tasks
- Delete Task

### Security
- JWT protected routes
- Password hashing
- Environment variable configuration

---

## API Endpoints

### Authentication

Register User

POST /api/v1/auth/register

Login User

POST /api/v1/auth/login

---

### Tasks

Get Tasks

GET /api/v1/tasks

Create Task

POST /api/v1/tasks

Delete Task

DELETE /api/v1/tasks/:id

---

## Project Structure

mern-task-manager
│
├── backend
│ ├── config
│ ├── controllers
│ ├── middleware
│ ├── models
│ ├── routes
│ ├── server.js
│ 
│
├── frontend
│ ├─src
│   ├── pages
│   ├── api.js
│   ├── App.jsx
│   └── main.jsx
│ 
│
├── postman_collection.json
└── README.md

---

## Setup Instructions

### Clone Repository


git clone <your-github-repo-url>
cd mern-task-manager


---

### Backend Setup


cd backend
npm install
npm run dev


Backend runs on:


http://localhost:5000


---

### Frontend Setup

Open a new terminal:


cd frontend
npm install
npm run dev


Frontend runs on:


http://localhost:5173


---

## Environment Variables

### Backend (.env)


MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
PORT=5000


### Frontend (.env)


VITE_API_URL=http://localhost:5000/api/v1


---

## API Documentation

A Postman collection is included in the repository:


postman_collection.json


Import it into Postman to test the APIs.

---

## Scalability Considerations

- Modular project architecture
- Middleware-based authentication
- Stateless API using JWT
- Easily extendable for additional modules
- Can be deployed using Docker and scaled with load balancers

---

## Author

Vital Varma