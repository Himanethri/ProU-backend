📌 ProU Backend Assignment — Employee & Task Management API

A simple, clean, production-ready backend built using Node.js, Express, and SQLite to manage employees and their assigned tasks.
This API supports employee creation, listing, and task CRUD operations with full validation, error handling, and relational integrity.

🚀 Features
✅ Employees

Create an employee

List employees

Email uniqueness validation

Field validation (name, role, email)

✅ Tasks

Create tasks

Update tasks

Delete tasks

List tasks with filters

Validate allowed status values

Validate assigned employee existence

✅ Technical Features

SQLite database

SQL migrations & seed scripts

Modular folder structure

Central error handling middleware

Validation using express-validator

Better-sqlite3 for fast SQL execution

Environment variable support

🗂 Project Structure
prou-backend/    
│    
├── db/  
│   ├── dev.sqlite3  
│   ├── db.js  
│   ├── migrations/  
│   │     └── 001_init.sql  
│   └── sample_data/  
│         └── seed.sql  
│  
├── models/  
│   ├── employeeModel.js    
│   └── taskModel.js  
│    
├── routes/  
│   ├── employees.js  
│   └── tasks.js  
│  
├── middlewares/  
│   └── errorHandler.js  
│      
├── scripts/  
│   ├── run-migrations.js  
│   └── run-seed.js  
│    
├── app.js    
├── index.js  
├── package.json  
├── .env  
└── README.md

⚙️ Setup & Installation
1️⃣ Clone the Repository
git clone <repo-url>
cd prou-backend

2️⃣ Install Dependencies
npm install

3️⃣ Apply Database Migrations
npm run migrate

4️⃣ Insert Sample Seed Data
npm run seed

5️⃣ Start the Server
npm run dev


Server runs at:

http://localhost:3000

📚 API Reference
➤ Health Check

GET /
Returns:

{ "status": "ok" }

🧑‍💼 Employees API
GET /employees

Returns all employees.

Example Response:
[
  {
    "id": 1,
    "name": "Asha Rao",
    "role": "Developer",
    "email": "asha@example.com"
  }
]

POST /employees
Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Developer"
}

Validation Rules:

name → required

email → required + valid + unique

role → string (optional)

Success Response:
{
  "id": 4,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Developer"
}

Error Example (duplicate email):
{ "error": "Email already exists" }

📋 Tasks API
GET /tasks

Supports filters:

/tasks?status=Open
/tasks?employeeId=1
/tasks?status=Completed&employeeId=2

POST /tasks
Request Body:
{
  "title": "Fix login bug",
  "status": "Open",
  "employeeId": 1
}

Validation:

title → required

status → must be one of:

Open

In Progress

Completed

employeeId → must reference an existing employee

Error Example:
{
  "errors": [
    { "msg": "Status must be one of: Open, In Progress, Completed" }
  ]
}

PUT /tasks/:id

Updates:

title

description

status

employee assignment

DELETE /tasks/:id

Deletes a task.

🧪 Sample Validation Tests
❌ Invalid Status
{
  "title": "Task 1",
  "status": "xyz"
}


Response:

{
  "errors": [
    { "msg": "Status must be one of: Open, In Progress, Completed" }
  ]
}

❌ Missing Title
{}


Response:

{
  "errors": [
    { "msg": "Title is required" }
  ]
}

💡 Design Choices

SQLite chosen for simplicity and portability

Better-sqlite3 for sync SQL + high performance

Full validation for clean API usage

Separation of concerns: models, routes, migrations

Proper HTTP status codes (400, 404, 201, etc.)

Custom error handler keeps responses consistent

🏁 Conclusion

This project demonstrates:

✔ Good understanding of backend structure  
✔ Clean routing and validation  
✔ Real-world relational logic  
✔ Professional code organization  
✔ Ready-to-use SQL database design

I designed the API to be simple, reliable, and scalable while strictly following the assignment requirements.

