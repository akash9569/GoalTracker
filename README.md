# 🎯 Goal Tracker

<div align="center">

![Goal Tracker Banner](https://img.shields.io/badge/Goal%20Tracker-Productivity%20App-4F46E5?style=for-the-badge&logo=target&logoColor=white)

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A modern, feature-rich productivity application to track your goals, manage tasks, and build consistent habits.**

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [API](#-api-endpoints) • [Contributing](#-contributing)

</div>

---

## 📸 Screenshots

<div align="center">

### 🏠 Dashboard
![Dashboard](./assets/dashboard.png)
*Main dashboard with productivity stats, today's tasks, and streak tracking*

### ✅ Task Management
![Tasks](./assets/tasks.png)
*Create, edit, complete, and organize your tasks efficiently*

### 📅 Calendar View
![Calendar](./assets/calendar.png)
*Visual calendar to track and plan tasks by date*

### 🌙 Dark Mode
![Dark Mode](./assets/dark-mode.png)
*Beautiful dark theme for comfortable night-time productivity*

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **User Authentication** | Secure JWT-based registration and login system |
| 📊 **Interactive Dashboard** | Real-time stats, productivity metrics, and streak tracking |
| ✅ **Task Management** | Create, edit, delete, complete, and archive tasks |
| 📅 **Calendar Integration** | Visual calendar view to track tasks by date |
| 🔥 **Streak System** | Track consecutive days of productivity |
| 🌓 **Theme Toggle** | Switch between elegant Light and Dark modes |
| 💾 **Import/Export** | Backup your data to JSON and restore anytime |
| 📱 **Responsive Design** | Seamless experience on desktop, tablet, and mobile |
| ⚡ **Real-time Updates** | Instant UI updates with optimized state management |
| 🎨 **Modern UI** | Clean, intuitive interface with smooth animations |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework with Hooks |
| **Vite** | Fast build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **React Router 6** | Client-side routing |
| **Axios** | HTTP client for API calls |
| **Framer Motion** | Smooth animations |
| **React Calendar** | Calendar component |
| **React Icons** | Icon library |
| **date-fns** | Date manipulation |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB |
| **JWT** | Token-based authentication |
| **bcryptjs** | Password hashing |
| **CORS** | Cross-origin resource sharing |
| **dotenv** | Environment variables |

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14.0 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas URI)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/goal-tracker.git
   cd goal-tracker
   ```

2. **Backend Setup**
   ```bash
   cd server
   npm install
   ```

   Create a `.env` file in the `server` directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/goal-tracker
   JWT_SECRET=your_super_secret_jwt_key_here
   ```

3. **Frontend Setup**
   ```bash
   cd ../client
   npm install
   ```

4. **Start the Application**

   **Terminal 1 - Start Backend:**
   ```bash
   cd server
   npm start
   ```

   **Terminal 2 - Start Frontend:**
   ```bash
   cd client
   npm run dev
   ```

5. **Access the Application**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:3000`

---

## 📁 Project Structure

```
goal-tracker/
├── client/                      # React Frontend
│   ├── src/
│   │   ├── components/          # Reusable UI Components
│   │   │   ├── ConfirmationModal.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskModal.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Authentication state
│   │   ├── pages/
│   │   │   ├── Archive.jsx
│   │   │   ├── Calendar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Tasks.jsx
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                      # Express Backend
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   ├── dataController.js    # Data import/export
│   │   └── taskController.js    # Task CRUD operations
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT verification
│   ├── models/
│   │   ├── Task.js              # Task schema
│   │   └── User.js              # User schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── dataRoutes.js
│   │   └── taskRoutes.js
│   ├── index.js                 # Server entry point
│   ├── package.json
│   └── .env                     # Environment variables
│
├── assets/                      # README images
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login user |
| `GET` | `/api/auth/profile` | Get user profile |
| `PUT` | `/api/auth/profile` | Update user profile |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Get all user tasks |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `PATCH` | `/api/tasks/:id/complete` | Toggle task completion |
| `PATCH` | `/api/tasks/:id/archive` | Archive a task |

### Data Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/data/export` | Export user data as JSON |
| `POST` | `/api/data/import` | Import data from JSON |

---

## 📝 Available Scripts

### Client
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Server
```bash
npm start        # Start production server
npm run dev      # Start with nodemon (hot reload)
```

---

## 🎨 Theme Support

Goal Tracker comes with built-in theme support:

| Theme | Description |
|-------|-------------|
| ☀️ **Light Mode** | Clean, bright interface for daytime use |
| 🌙 **Dark Mode** | Eye-friendly dark theme for night productivity |

Toggle between themes using the theme switch in the header.

---

## 🔒 Security Features

- ✅ **Password Hashing** - bcrypt with salt rounds
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Protected Routes** - Middleware-based route protection
- ✅ **Input Validation** - Server-side data validation
- ✅ **CORS Configuration** - Controlled cross-origin access

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Contribution Guidelines
- Follow the existing code style
- Write meaningful commit messages
- Update documentation as needed
- Test your changes thoroughly

---

## 📋 Roadmap

- [ ] Add task categories/tags
- [ ] Implement task priorities
- [ ] Add recurring tasks
- [ ] Push notifications
- [ ] Team collaboration features
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Pomodoro timer integration

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Akash Singh**

- GitHub: [@akashsingh](https://github.com/akashsingh)

---

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for utility-first styling
- MongoDB for flexible data storage
- Open source community for inspiration

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge)
![Built with React](https://img.shields.io/badge/Built%20with-React-61DAFB?style=for-the-badge&logo=react&logoColor=white)

</div>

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
