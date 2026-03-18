# Car Management REST API 🚗

Leraning project wrote using Node.js + Express for managing car database.

## Functionality

- CRUD
- Data validation
- Filtering by car mark (`?make=Toyota`)
- Architecture is distributed in Routes, Controllers та Services

## Endpoints

- `GET /api/cars` — get all cars
- `GET /api/cars?make=Tesla` — filtration
- `POST /api/cars` — add new car
- `PUT /api/cars/:id` — update data
- `DELETE /api/cars/:id` — delete item
