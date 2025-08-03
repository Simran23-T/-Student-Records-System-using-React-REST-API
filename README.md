# Student Records System using React & REST API

A simple **Student Records Management System** built with **React.js** for the frontend and **JSON Server** as a mock RESTful API. This application allows users to **create**, **read**, **update**, and **delete (CRUD)** student records.

## 📌 Features

- View a list of all students
- Add a new student
- Edit existing student details
- Delete a student record
- View detailed information about a student
- Form validations for input fields
- Responsive and modern UI

## 💻 Tech Stack

| Layer       | Technology         |
|-------------|--------------------|
| Frontend    | React.js, React Router |
| Backend     | JSON Server (Mock REST API) |
| Styling     | CSS (App.css)      |

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed
- JSON Server installed globally

```bash
npm install -g json-server
```

Run JSON Server
Make sure db.json exists in the root directory.

npx json-server --watch db.json --port 8000


🔗 API Endpoints
Method	URL	Description
GET	/students	Fetch all students
GET	/students/:id	Fetch student by ID
POST	/students	Create new student
PUT	/students/:id	Update student
DELETE	/students/:id	Delete student




