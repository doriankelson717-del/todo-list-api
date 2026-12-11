# Todo API

A RESTful API for managing a to-do list with **user authentication**, **JWT tokens**, and **per-user data isolation**. Built with Node.js, Express, and SQLite.

## Features

- User registration and login (bcrypt password hashing, JWT tokens)
- Full CRUD on todos
- Per-user isolation — users can only see/modify their own todos
- Pagination and filtering on the list endpoint
- Input validation on all inputs
- Consistent JSON error responses

## Tech Stack

- Node.js (v18+)
- Express
- better-sqlite3 (SQLite)
- bcryptjs (password hashing)
- jsonwebtoken (JWT)

## Setup

```bash
git clone https://github.com/YOUR_USERNAME/todo-api.git
cd todo-api
npm install
cp .env.example .env
# Edit .env and set JWT_SECRET to a long random string
npm start
```
## Project URL
https://roadmap.sh/projects/todo-list-api