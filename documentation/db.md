
# db

DB: SQLite (`db/airplane.db`)

## users
- email (STRING, UNIQUE, not null)
- password (STRING, not null)
- admin (BOOLEAN, default false)
- is_active (BOOLEAN, default true)

## flights
- id (INTEGER, PK, autoincrement)
- code (STRING, UNIQUE)
- origin (STRING)
- destination (STRING)
- departure_time (STRING / ISO)
- arrival_time (STRING / ISO)
- max_per_user (INTEGER)
- is_active (BOOLEAN, default true)

## seats
- id (INTEGER, PK)
- flight_id (FK -> flights.id)
- seat_no (STRING)
- is_blocked (BOOLEAN)

## reservations
- id (INTEGER, PK)
- user_id (FK -> users.id)
- flight_id (FK -> flights.id)
- seat_no (STRING)
- status (STRING, default 'CONFIRMED')


