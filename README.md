# BlogSpace – Full Stack Blog Application

BlogSpace is a full-stack blog application where users can create, publish, manage, and explore blog posts. It provides secure user authentication, a personalized dashboard, and a responsive user interface.

## 🚀 Features

- User Registration and Login
- Secure JWT-based Authentication
- Protected Dashboard Routes
- User-specific Blog Management
- Create, Read, Update, and Delete (CRUD) Blog Posts
- Search Blogs
- Filter Blogs by Category
- View Individual Blog Details
- User Profile Information
- Logout Functionality
- Responsive Design for Mobile and Desktop

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs

### Database
- MySQL

## 📁 Project Structure

```text
BlogSpace/
│
├── Backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── postRoutes.js
│   │   └── userRoutes.js
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── Frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── create.html
│   ├── blog-details.html
│   ├── style.css
│   ├── app.js
│   └── README.md
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Gayatri-wadekar/BlogSpace_FullStack_Project.git
```

### 2. Navigate to the Backend Folder

```bash
cd BlogSpace_FullStack_Project/Backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the Backend folder and configure your MySQL database credentials and JWT settings.

Use the environment variable names required by your existing backend code.

**Important:** Never upload your `.env` file to GitHub.

### 5. Start the Backend Server

```bash
npm start
```

The backend server runs on:

```text
http://localhost:5000
```

### 6. Configure MySQL

- Start your MySQL server.
- Create or use the `blogspace` database.
- Configure the database connection in the backend environment settings.

### 7. Run the Frontend

Open the Frontend folder in VS Code and run `index.html` using the Live Server extension.

## 🔐 Authentication and Security

- JWT-based user authentication.
- Middleware-based protection for private API routes.
- Password hashing using bcryptjs.
- Authorization checks for blog ownership.
- Users can manage only their own blog posts.

## 🔗 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | User login |
| GET | `/api/posts` | Get all public blogs |
| GET | `/api/posts/my` | Get logged-in user's blogs |
| POST | `/api/posts/create` | Create a blog |
| PUT | `/api/posts/update/:id` | Update a blog |
| DELETE | `/api/posts/delete/:id` | Delete a blog |

Protected endpoints require a valid JWT token.

## 🎯 Project Objective

The objective of BlogSpace is to build a practical full-stack blogging platform while learning frontend development, backend API development, database integration, authentication, authorization, and responsive web design.

## 👩‍💻 Developed By

**Gayatri Wadekar**

GitHub: [Gayatri-wadekar](https://github.com/Gayatri-wadekar)

Project: [BlogSpace Full Stack Project](https://github.com/Gayatri-wadekar/BlogSpace_FullStack_Project)

---

⭐ If you find this project interesting, feel free to explore the repository!
