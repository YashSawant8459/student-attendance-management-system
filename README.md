# Student & Attendance Management System

A full-stack web application built to manage students, academic records, lectures, user accounts, and attendance efficiently.

## Live Demo

- **Frontend:** https://student-attendance-system-lake-three.vercel.app/
- **Backend:** https://student-attendance-management-system-production-8fa7348d.up.railway.app

## Application Screenshots

### Admin Dashboard
![Admin Dashboard](screenshots/dashboard.png)

### Student Management
![Student Management](screenshots/students.png)

### Attendance Management
![Attendance Management](screenshots/attendance.png)

### Student My Attendance
![Student My Attendance](screenshots/my-attendance.png)

## Features

### Authentication & User Management
- Role-based login for Admin, Teacher, and Student.
- User account creation and management.
- Student and teacher registration requests.
- Admin approval and rejection of registration requests.
- Secure password storage using BCrypt.
- JWT-based authentication.

### Student Management
- Add, update, view, and deactivate student records.
- Manage student details, departments, academic years, and semesters.
- Link student records with login accounts.

### Subject & Lecture Management
- Create and manage subjects.
- Create and manage lectures.
- Deactivate records while preserving historical data.

### Attendance Management
- Teachers can mark student attendance.
- View attendance records.
- Students can view their personal attendance.
- Attendance percentage calculation.

### Dashboard
- Student statistics.
- Department and academic-year information.
- Subject and lecture counts.
- Top department statistics.

### Account Management
- Manage user accounts.
- Assign roles.
- Link student accounts with existing student records.

## Technology Stack

**Frontend**
- React
- JavaScript
- Vite
- CSS

**Backend**
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication

**Database**
- MySQL

**Deployment**
- Vercel (Frontend)
- Railway (Backend)

## Project Structure

```text
student-attendance-management-system/
│
├── .mvn/
│   └── wrapper/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── attendance/
│   │   │   ├── lectures/
│   │   │   └── Subjects/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/studentmanagement/
│   │   │       ├── controller/
│   │   │       ├── dto/
│   │   │       ├── entity/
│   │   │       ├── Exception/
│   │   │       ├── repository/
│   │   │       ├── security/
│   │   │       └── service/
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       └── templates/
│   │
│   └── test/
│       └── java/
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

**Note:** Generated folders such as `node_modules`, `dist`, and `target` are intentionally excluded.

## Getting Started

### Prerequisites

- Java (version compatible with the project configuration)
- Maven
- Node.js and npm
- MySQL Server

### 1. Clone the Repository

```bash
git clone https://github.com/YashSawant8459/student-attendance-management-system.git
cd student-attendance-management-system
```

### 2. Configure the Database

Create a MySQL database:

```sql
CREATE DATABASE student_management;
```

Configure the following environment variables for the backend:

```text
DB_URL=jdbc:mysql://localhost:3306/student_management
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret
```

### 3. Run the Backend

From the project root:

```bash
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Security

- Passwords are stored using BCrypt hashing.
- JWT authentication protects secured API endpoints.
- Role-based authorization restricts access to application features.
- Sensitive configuration is supplied through environment variables.

## Future Improvements

- Enhanced reporting and analytics.
- Export attendance reports.
- Improved dashboard visualizations.
- Additional automated testing.

## Author

**Yash Sawant**

GitHub: https://github.com/YashSawant8459
