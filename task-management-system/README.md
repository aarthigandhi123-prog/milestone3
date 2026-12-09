# Task Management System API

A beginner-friendly Task Management REST API built with **Node.js, Express.js, MongoDB and Mongoose**. It supports CRUD operations, validation, status/priority filters, title search, sorting, pagination and task statistics.

## Features

- Create, view, update and delete tasks.
- Defaults: `status = Pending`, `priority = Medium`.
- Filter by status and priority.
- Search task titles (case-insensitive).
- Sort by creation date or due date.
- Pagination using `page` and `limit`.
- Task summary counts.
- Mongoose schema validation and centralized error handling.
- JSON responses with HTTP status codes.

## Tech stack

Node.js, Express.js, MongoDB Atlas/local MongoDB, Mongoose, dotenv, Nodemon and Postman.

## Requirements

Install Node.js (LTS) and npm. Use MongoDB locally or create a MongoDB Atlas database.

## Setup

1. Extract the ZIP and open the project folder in VS Code.
2. Install packages:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root by copying `.env.example`.
4. Set `MONGODB_URI` in `.env`. Example local URI:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/task_management
   NODE_ENV=development
   ```

   For MongoDB Atlas, paste your Atlas connection string as the value of `MONGODB_URI`. Replace the username, password and database name. Do not share or commit your `.env` file.

5. Start MongoDB if you are using a local database.
6. Start the API:

   ```bash
   npm run dev
   ```

   Or use `npm start` for normal mode.

7. Open `http://localhost:5000/`. You should receive a JSON server-status response.

## API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task counts |

### Create task body

```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

Only `title` is required. `description` and `dueDate` are optional. If status or priority is omitted, their defaults are applied.

### Filters, search, sort and pagination

You can combine query parameters:

- `GET /api/tasks?status=Pending`
- `GET /api/tasks?priority=High`
- `GET /api/tasks?search=assignment`
- `GET /api/tasks?sort=latest`
- `GET /api/tasks?sort=oldest`
- `GET /api/tasks?sort=dueDate`
- `GET /api/tasks?sort=dueDateDesc`
- `GET /api/tasks?page=1&limit=10`
- Example combined: `/api/tasks?status=Pending&priority=High&search=node&sort=latest&page=1&limit=10`

Allowed status values: `Pending`, `In Progress`, `Completed`.

Allowed priority values: `Low`, `Medium`, `High`.

### Update task body

Send only the fields that need to change:

```json
{
  "status": "In Progress",
  "priority": "High"
}
```

## Response and status codes

Responses are JSON and include `success` and `message` fields.

- `200` - request successful
- `201` - task created
- `400` - invalid input, invalid ID or invalid query parameter
- `404` - route or task not found
- `500` - unexpected server error

## Postman testing

1. Import `postman/Task-Management-API.postman_collection.json` into Postman.
2. The collection has a `baseUrl` variable set to `http://localhost:5000`.
3. Run **Create task** first. The collection saves the returned task ID into the `taskId` collection variable.
4. Run the remaining requests. Update/delete requests use `{{taskId}}`.
5. Try invalid ID, invalid status, missing title and a non-existing task ID to capture error screenshots.

## Project structure

```text
task-management-system/
├── config/db.js
├── models/taskModel.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── middleware/errorMiddleware.js
├── postman/Task-Management-API.postman_collection.json
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Git and GitHub submission

Create a **public** GitHub repository. Do not upload `.env` or `node_modules`.

Suggested meaningful commit plan (make these commits as you complete each step):

1. `chore: initialize Node project`
2. `chore: add project scripts and dependencies`
3. `feat: configure environment variables`
4. `feat: connect MongoDB with Mongoose`
5. `feat: create task schema and model`
6. `feat: configure Express server`
7. `feat: add task routes`
8. `feat: implement create and read task APIs`
9. `feat: implement update and delete task APIs`
10. `feat: add filters search and sorting`
11. `feat: add task statistics endpoint`
12. `feat: add validation and centralized error handling`
13. `docs: add API documentation and setup guide`
14. `test: add Postman collection`

Example commands:

```bash
git init
git add .
git commit -m "chore: initialize task management API"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

For the assessment's 12-commit requirement, create the commits progressively while building the project. Do not create fake or empty commits just to increase the count.

## Deployment

For Render/Railway or another Node.js host:

1. Push the project to GitHub.
2. Create a new web service from the repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables in the hosting dashboard:
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `NODE_ENV` = `production`
   - `PORT` is normally provided by the hosting platform; the app uses it automatically.
6. In MongoDB Atlas, configure a database user and allow network access from your deployment host. For a learning deployment, follow Atlas guidance and avoid exposing credentials.
7. Test the deployed URL and all endpoints in Postman.

Live API URL: add your deployed URL here after deployment.

## AI usage note

AI assistance was used to help draft the initial project structure, explain API implementation and identify possible validation/error-handling cases. Review, run, test and understand every file before submission. Update this note to accurately describe how you used AI and what you personally changed.

## Viva preparation

Be ready to explain:
- What Node.js and Express.js do.
- What a REST API is and why GET, POST, PATCH and DELETE are used.
- What Mongoose schema and model mean.
- Why `.env` is used and why it is excluded from Git.
- How route parameters (`:id`) and query parameters (`?status=Pending`) differ.
- How async/await handles database operations.
- Why validation and HTTP status codes are important.
- How the Postman collection tests the API.
