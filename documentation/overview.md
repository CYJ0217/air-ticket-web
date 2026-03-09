# project overview

This project is created for the web advanced course. 
The website is for selecting seats, creating flights, making reservation etc.
The project demonstrates full-stack development using Node.js (Express) 
and Svelte, implementing authentication, authorization, and a RESTful API.

# REST API Overview

| Method | Endpoint                     | Description                                      | Access |
|------|------------------------------|--------------------------------------------------|--------|
| POST | /api/auth/login              | User login (returns JWT)                         | Public |
| POST | /api/auth/register           | Register a new user                              | Public |
| PUT  | /api/auth/edit               | Edit logged-in user's profile                    | User   |
| GET  | /api/flights                 | List flights (search by origin/destination)      | User   |
| GET  | /api/flights/:id/seats       | Get available seats for a specific flight        | User   |
| GET  | /api/flights/admin           | List all flights (admin overview)                | Admin  |
| POST | /api/flights                 | Create a new flight                              | Admin  |
| DELETE | /api/flights/:id           | Delete a flight                                  | Admin  |
| POST | /api/reservations            | Create one or more reservations                  | User   |
| GET  | /api/reservations/my         | Get all reservations of the logged-in user       | User   |
| DELETE | /api/reservations/:id      | Cancel a reservation                             | User   |

## Tech Stack

| Layer | Technology | 
|------|-------------|
| Frontend | Svelte |
| Backend | Node.js + Express |
| Database | SQLite (via Sequelize ORM) |
| Auth | JWT (JSON Web Token) |
| Docs | Swagger UI |
