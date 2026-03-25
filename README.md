# 🚀 User Management REST API

A simple and scalable User Management API built using **Node.js, Express, and JSON storage**.

---

## 📌 Features

- Create, Read, Update, Delete Users (CRUD)
- Search users by name
- Sort users by:
  - Name
  - Company
- UUID-based unique user IDs
- JSON file as database

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- UUID
- fs-extra

---

## 📁 Project Structure
user-management-api/
│
├── data/users.json
├── routes/userRoutes.js
├── controllers/userController.js
├── utils/fileHandler.js
├── server.js


---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd user-management-api

Install dependencies
npm install

Run the server
npm run dev


Server will run at:
http://localhost:3000


📡 API Endpoints
🔹 GET /users
Get all users
Query params:
search → search by name
sort=name|company
order=asc|desc
🔹 GET /users/:id
Get user by ID
🔹 POST /users
Create new user
{
  "name": "Hashma",
  "email": "hashma@gmail.com",
  "phone": "9876543210",
  "company": "Google"
}
🔹 PUT /users/:id
Update user
🔹 DELETE /users/:id
Delete user
📌 Example Queries
/users?search=hash
/users?sort=name&order=asc
/users?sort=company&order=desc
⚠️ Validation Rules
Name is required
Email is required
👩‍💻 Author

Hashma Sulthana Shaik


