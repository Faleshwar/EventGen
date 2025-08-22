# 🎉 EventGen - Full Stack Event Management System

**EventGen** is a full stack role-based Event Mangement System built with:
- **Backend:** Spring Boot + MySQL + Spring Security (JWT)
- **Frontend:** React.js (Vite) + Tailwind CSS

It allows **Organizers** to manage events (CRUD operations) and **Users** to browse, book, cancel, and view their event bookings.

It provides two roles: **User** and **Organizer**.
- **Organizer** can manage events (CRUD).
- **Users** can browse, book, cancel, and view their bookings.

---
## Features

###  User
- Browse all available events.
- View event details.
- Book tickets for an event.
- Cancel a booking.
- View "My Bookings".

### Organizer
- Create new events.
- Update existing events.
- Delete events.
- View all their created events.

### Authentication
- Role-based access: `USER` vs `ORGANIZER`.
- Secure endpoints using Spring Security + JWT.

---

## Tech Stack
 
### Backend
- Spring Boot
- Spring Security + JWT
- MySQL
- JPA/Hibernate
- Maven
- Cloudinary

### Frontend
- React.js
- Tailwind CSS
- React Router


---
## How to run

## Clone the repository

```bash
git clone https://github.com/yourusername/eventgen.git
cd eventgen
```

Before running the project, create a `.env` file in the root of backend and frontend folders with following variables.

### 1. Setup Backend

Go to the backend folder:

`cd backend`

Create .env file and provide environment variables
```
DB_URL=your_db_url
DB_USER=your_db_user
DB_PASSWORD=your_db_password
FRONTEND_URL=your_frontend_url
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
```

Run backend with Maven:

```bash
./mvnw spring-boot:run
```

By default backend runs on
`http://localhost:8080`

### 2. Setup Frontend
Go to frontend folder:

`cd frontend`

Create .env file:

```
VITE_API_URL=http://localhost:8080
```
### Install Dependency

`npm install`

Start developement server:

`npm run dev`

By default frontend run on:

`http://localhost:5173`

### 4 Access Application
- Open frontend in browser

http://localhost:5173

- API endpoints (Postman)

http://localhost:8080

---


