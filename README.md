# ACT College Library Management System

A RESTful API for managing a college library. This project was developed as an individual academic project to demonstrate modern web development concepts, including RESTful API development, MVC architecture, JWT authentication, role-based authorization, structured logging, and PostgreSQL database integration.

## Developer

**Name:** Noha Dengia
**ID:** 035/BSC-B6/2023

## Technologies Used

* **Node.js** - JavaScript runtime
* **Express.js** - Web framework and routing
* **PostgreSQL** - Relational database
* **JWT** - Token-based authentication
* **bcryptjs** - Password hashing
* **Winston** - Application logging
* **Morgan** - HTTP request logging
* **express-validator** - Input validation
* **CORS** - Cross-origin resource sharing

## Project Features

The system provides the following functionality:

* User registration and login using JWT authentication
* Role-based authorization (Admin/User)
* Book management (Create, Read, Update, Delete)
* Member management (Create, Read, Update, Delete)
* Borrow and return book management
* Automatic overdue fine calculation
* Search functionality for books and members
* Input validation
* Centralized error handling
* Application and request logging
* RESTful API architecture
* PostgreSQL database integration

## API Endpoints

### Authentication

| Method | Endpoint             | Description                    |
| ------ | -------------------- | ------------------------------ |
| POST   | `/api/auth/register` | Register a new user            |
| POST   | `/api/auth/login`    | Login and receive JWT token    |
| GET    | `/api/auth/me`       | Get logged-in user information |

### Books

| Method | Endpoint         | Description             |
| ------ | ---------------- | ----------------------- |
| GET    | `/api/books`     | View all books          |
| GET    | `/api/books/:id` | View a single book      |
| POST   | `/api/books`     | Add a new book          |
| PUT    | `/api/books/:id` | Update book information |
| DELETE | `/api/books/:id` | Delete a book           |

### Members

| Method | Endpoint           | Description               |
| ------ | ------------------ | ------------------------- |
| GET    | `/api/members`     | View all members          |
| GET    | `/api/members/:id` | View a member             |
| POST   | `/api/members`     | Register a member         |
| PUT    | `/api/members/:id` | Update member information |
| DELETE | `/api/members/:id` | Remove a member           |

### Loans

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| GET    | `/api/loans`            | View all loans         |
| GET    | `/api/loans/overdue`    | View overdue books     |
| POST   | `/api/loans`            | Borrow a book          |
| PUT    | `/api/loans/:id/return` | Return a borrowed book |

## Database Schema

The project uses four relational database tables:

* **users** – stores user accounts and authentication information.
* **books** – stores book information.
* **members** – stores registered library members.
* **loans** – records borrowed and returned books.

Foreign key relationships ensure data consistency between books, members, and loans.

## Installation

1. Clone the repository.

```bash
git clone <repository-url>
cd act_library-main
```

2. Install dependencies.

```bash
npm install
```

3. Create the PostgreSQL database.

```bash
createdb act_library

psql -U postgres -d act_library -f database.sql
```

4. Configure environment variables.

```bash
cp .env.example .env
```

Update the `.env` file with your PostgreSQL credentials and JWT secret.

5. Start the application.

```bash
npm start
```

or

```bash
npm run dev
```

6. Test the API.

```bash
curl http://localhost:3000/
```

## Authentication

Protected endpoints require a valid JWT token.

After logging in, include the token in the request header:

```text
Authorization: Bearer <your_jwt_token>
```

## Logging

The application uses **Morgan** to record HTTP requests and **Winston** to log application events, warnings, and errors.

## Error Handling

A centralized error-handling middleware returns consistent JSON responses.

Example:

```json
{
  "success": false,
  "message": "Error description"
}
```

## Learning Outcomes

Through this project, I gained practical experience in:

* Designing RESTful APIs
* Implementing MVC architecture
* Building secure authentication using JWT
* Password hashing with bcrypt
* PostgreSQL database design
* Express middleware development
* Request validation
* Error handling
* Application logging
* Backend project organization

