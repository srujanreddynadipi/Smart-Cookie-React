# 📌 Clubs API

A simple RESTful API to manage **clubs** stored in a **SQL database** using **Node.js** and **Express.js**. This API allows full **CRUD (Create, Read, Update, Delete)** operations. 
The database connection credentials are securely stored in a `.env` file.

---

## 🚀 Features

- **Get all clubs**
- **Get a club by ID,Club_name,Club_school_name**
- **Add a new club**
- **Update club details**
- **Delete a club**

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **SQL Database** (MySQL)
- **dotenv** (for environment variable management)

---

## 📡 API Endpoints

| Method   | Endpoint         | Description        |
|----------|------------------|--------------------|
| GET      | `/api/clubs`     | Fetch all clubs    |
| GET      | `/api/clubs/:id` | Fetch a single club|
| POST     | `/api/clubs`     | Create a new club  |
| PUT      | `/api/clubs/:id` | Update a club      |
| DELETE   | `/api/clubs/:id` | Delete a club      |


#  School Admin & Sponsor API

A simple RESTful API to manage *School Admins* and *Sponsors* in a *MySQL database* using *Node.js* and *Express.js*.

---

##  Features

- *Add a new school admin*
- *Get all school admins*
- *Update a school admin*
- *Delete a school admin*
- *Search school admins by name or school ID*
- *Add a new sponsor*
- *Get all sponsors*
- *Update a sponsor*
- *Delete a sponsor*
- *Search sponsors by name or school ID*

---

##  Tech Stack

- *Node.js*
- *Express.js*
- *MySQL*
- *dotenv*

---

##  API Endpoints

###  School Admins

| Method | Endpoint                      | Description                     |
|--------|-------------------------------|---------------------------------|
| POST   | /api/register/school-admin    | Add a new school admin          |
| GET    | /api/register/school-admin    | Get all school admins           |
| PUT    | /api/register/school-admin/:id| Update school admin by ID       |
| DELETE | /api/register/school-admin/:id| Delete school admin by ID       |
| GET    | /api/register/school-admin/search | Search admins by query params |

---

###  Sponsors

| Method | Endpoint                      | Description                    |
|--------|-------------------------------|--------------------------------|
| POST   | /api/register/sponsor         | Add a new sponsor              |
| GET    | /api/register/sponsor         | Get all sponsors               |
| PUT    | /api/register/sponsor/:id     | Update sponsor by ID           |
| DELETE | /api/register/sponsor/:id     | Delete sponsor by ID           |
| GET    | /api/register/sponsor/search  | Search sponsors by query params|

---
