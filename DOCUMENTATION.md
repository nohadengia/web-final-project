# Project Documentation / Report

**Project Title:** ACT College Library Management System
**Course:** Node.js + Express + EJS Mini Application
**Submission Date:** June 15, 2026

---

# 1. Introduction

For this project, I developed a Library Management System for a college. I chose this idea because a library is a familiar environment that provides a practical way to implement Create, Read, Update, and Delete (CRUD) operations on multiple types of data, including books, members, and loans.

The application is server-side rendered, meaning the HTML pages are generated on the server using EJS before being sent to the browser. This approach is different from using a separate frontend framework such as React.

# 2. Objectives

* Practice building a backend application using Express.js.
* Use EJS to render dynamic web pages.
* Store and manage data in a PostgreSQL database.
* Learn how to reuse code using EJS partials.
* Strengthen my understanding of full-stack web application development.

# 3. System Overview

The system allows users to manage three main components:

1. **Books** – stores information about books available in the library.
2. **Members** – manages students, teachers, or staff who can borrow books.
3. **Loans** – keeps records of borrowed and returned books.

The application also includes a **Dashboard** that displays quick statistics about the library.

# 4. How It Works

## Books

The librarian can add a new book by entering its title, author, ISBN, category, and number of copies. Existing books can also be edited or deleted. The books page displays the number of available copies for each book.

A search feature allows books to be found by title, author, or category using PostgreSQL's `ILIKE` operator for case-insensitive searching.


The application allows the librarian to register new library members by recording their name, email, phone number, and member type (Student, Teacher, or Staff). Member information can also be updated or removed whenever necessary.

## Loans (Borrow & Return)

When a member borrows a book:

* A new loan record is created with the status **Borrowed**.
* The available copies of the selected book decrease by one.

When the book is returned:

* The loan status changes to **Returned**.
* The return date is recorded.
* The available copies increase by one.

The system only allows books with available copies to be borrowed.

## Overdue Books & Fines

A loan becomes overdue when its due date has passed and the book has not yet been returned.

The application calculates overdue days using:

`CURRENT_DATE - due_date`

The fine is calculated as:

`Days Late × Fine Rate`

The fine rate is stored in `config.js` (default: **5 Birr per day**) so it can easily be changed.

The Overdue page displays:

1. A summary of the total fines owed by each member.
2. A detailed list of all overdue books and their calculated fines.

# 5. Database Design

The project uses three database tables.

## books

| Column           | Type      | Notes       |
| ---------------- | --------- | ----------- |
| id               | SERIAL    | Primary Key |
| title            | VARCHAR   | Required    |
| author           | VARCHAR   | Required    |
| isbn             | VARCHAR   |             |
| category         | VARCHAR   |             |
| total_copies     | INTEGER   |             |
| available_copies | INTEGER   |             |
| created_at       | TIMESTAMP |             |

## members

| Column      | Type      | Notes                     |
| ----------- | --------- | ------------------------- |
| id          | SERIAL    | Primary Key               |
| full_name   | VARCHAR   | Required                  |
| email       | VARCHAR   |                           |
| phone       | VARCHAR   |                           |
| member_type | VARCHAR   | Student / Teacher / Staff |
| created_at  | TIMESTAMP |                           |

## loans

| Column      | Type    | Notes                 |
| ----------- | ------- | --------------------- |
| id          | SERIAL  | Primary Key           |
| book_id     | INTEGER | Foreign Key → books   |
| member_id   | INTEGER | Foreign Key → members |
| borrow_date | DATE    |                       |
| due_date    | DATE    |                       |
| return_date | DATE    |                       |
| status      | VARCHAR | Borrowed / Returned   |

The `loans` table connects the `books` and `members` tables using foreign keys, allowing SQL joins to display meaningful information instead of numeric IDs.

# 6. Technical Concepts Demonstrated

This project demonstrates several important web development concepts:

* Express server configuration in `app.js`.
* Routing using `express.Router()` with separate route files.
* Middleware including `express.static`, `express.urlencoded`, and a custom logging middleware.
* CRUD operations for books and members.
* Borrowing and returning books through loan management.
* HTML form handling using `req.body`.
* Dynamic page rendering using EJS templates.
* Reusable layouts using EJS partials.
* PostgreSQL database operations using the `pg` library.

# 7. Research Component: EJS Partials

Although EJS partials were only briefly introduced, I researched how they improve code organization.

A partial is a reusable section of an EJS template. I created a `partials` folder containing `header.ejs` and `footer.ejs`, which are included on every page.

```ejs
<%- include('../partials/header', { title: 'Books' }) %>
   ... page content ...
<%- include('../partials/footer') %>
```

This approach avoids repeating common layout code such as the navigation bar and page footer. Any future changes only need to be made in one file, making the project easier to maintain.

# 8. Challenges I Faced

During development, I encountered several challenges:

* Configuring PostgreSQL and establishing a successful connection with Node.js.
* Correctly setting include paths for EJS partials in nested folders.
* Ensuring that available book copies were updated correctly during borrowing and returning.
* Testing and debugging CRUD operations to ensure data consistency.

# 9. Possible Future Improvements

In future versions, I would like to add:

* User authentication for librarians.
* Dashboard widgets showing overdue books.
* More advanced search and filtering features.
* Better form validation and user-friendly error messages.
* Email notifications for overdue books.
* Pagination for large datasets.

