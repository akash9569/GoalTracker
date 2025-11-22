# Goal Tracker Web Application

A clean, modern, and productivity-focused Goal Tracker application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **User Authentication**: Register, Login, JWT-based auth.
- **Dashboard**: View stats, today's tasks, and productivity streak.
- **Task Management**: Create, edit, delete, complete, and archive tasks.
- **Calendar View**: Visual calendar to track tasks by date.
- **Streak System**: Tracks consecutive days of productivity.
- **Theme Toggle**: Switch between Light and Dark modes.
- **Import/Export**: Backup your data to JSON and restore it.
- **Responsive Design**: Works on desktop and mobile.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, React Router, React Calendar, React Icons, Axios.
- **Backend**: Node.js, Express, Mongoose, JWT, Bcrypt.
- **Database**: MongoDB.

## Setup Instructions

### Prerequisites

- Node.js (v14+)
- MongoDB (Local or Atlas URI)

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Backend Setup**:
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/goal-tracker
    JWT_SECRET=your_jwt_secret_key
    ```

3.  **Frontend Setup**:
    ```bash
    cd client
    npm install
    ```

### Running the Application

1.  **Start the Backend**:
    ```bash
    cd server
    npm run dev
    ```
    Server will run on `http://localhost:5000`.

2.  **Start the Frontend**:
    ```bash
    cd client
    npm run dev
    ```
    Client will run on `http://localhost:5173`.

3.  Open your browser and navigate to `http://localhost:5173`.

## API Documentation

### Auth
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and get token.
- `GET /api/auth/profile`: Get current user profile.
- `PUT /api/auth/profile`: Update profile.

### Tasks
- `GET /api/tasks`: Get all active tasks.
- `POST /api/tasks`: Create a task.
- `PUT /api/tasks/:id`: Update a task.
- `DELETE /api/tasks/:id`: Delete a task.
- `PATCH /api/tasks/:id/complete`: Toggle completion status.
- `PATCH /api/tasks/:id/archive`: Archive a task.
- `GET /api/tasks/archived`: Get archived tasks.

### Data
- `GET /api/data/export`: Export tasks as JSON.
- `POST /api/data/import`: Import tasks from JSON.

## License

ISC
