# Todo API

A REST API for managing a small in-memory todo list, built with Node.js and Express.

## Features

- List all todos or filter by completion status
- Create, retrieve, and update todos
- Delete todos with API key authentication
- JSON request and response bodies
- Request logging and JSON error responses

## Requirements

- Node.js 18 or later
- npm

## Installation

```powershell
npm install
```

## Running the server

```powershell
npm run dev
```

The API starts on `http://localhost:3000` by default. Set a different port with the `PORT` environment variable:

```powershell
$env:PORT = "4000"
npm run dev
```

## API

All responses use JSON.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Health check |
| GET | `/todos` | Get all todos |
| GET | `/todos?done=true` | Get completed todos |
| GET | `/todos?done=false` | Get incomplete todos |
| GET | `/todos/:id` | Get a todo by ID |
| POST | `/todos` | Create a todo |
| PATCH | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |

### Todo object

```json
{
  "id": 1,
  "title": "Learn Express",
  "done": false
}
```

### Create a todo

```powershell
Invoke-RestMethod -Method POST -Uri "http://localhost:3000/todos" -ContentType "application/json" -Body '{"title":"Write documentation"}'
```

The title must be a string containing at least 3 characters.

### Update a todo

```powershell
Invoke-RestMethod -Method PATCH -Uri "http://localhost:3000/todos/1" -ContentType "application/json" -Body '{"done":true}'
```

Both `title` and `done` are optional in the request body.

### Delete a todo

Deletion requires the `x-api-key` header.

```powershell
Invoke-RestMethod -Method DELETE -Uri "http://localhost:3000/todos/1" -Headers @{ "x-api-key" = "secret" }
```

## Error responses

Errors use a JSON object containing an error message:

```json
{
  "error": "Todo not found"
}
```

Common status codes include `400` for invalid input, `401` for missing or invalid API keys, `404` for unknown routes or todos, and `500` for server errors.

## Storage

Todos are stored in memory. All data is reset whenever the server restarts.
