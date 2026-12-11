# To-Do App

A simple demo to-do app: a Node.js/Express REST API with in-memory storage and a plain HTML/CSS/JavaScript frontend. Tasks are lost when the server restarts.

## Project structure

```
todo-app/
├── package.json
├── .gitignore
├── README.md
├── src/
│   ├── app.js        # Express app and REST API routes
│   └── server.js     # Starts the HTTP server
├── public/           # Static frontend served by Express
│   ├── index.html
│   ├── style.css
│   └── app.js
└── test/
    └── api.test.js   # API tests (node:test)
```

## Run locally

Requires Node.js 18 or newer.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open <http://localhost:3000>.

Use a different port with `PORT=4000 npm start` (macOS/Linux) or `$env:PORT=4000; npm start` (PowerShell).

Other scripts: `npm run dev` (restart on file changes) and `npm test` (run API tests).

## REST API

| Method | Endpoint         | Description                                                             |
| ------ | ---------------- | ----------------------------------------------------------------------- |
| GET    | `/api/tasks`     | List all tasks                                                          |
| POST   | `/api/tasks`     | Add a task. Body: `{ "title": "..." }`                                  |
| PATCH  | `/api/tasks/:id` | Complete a task. Body `{ "completed": true/false }`, or empty to toggle |
| DELETE | `/api/tasks/:id` | Delete a task                                                           |

A task looks like `{ "id": 1, "title": "Buy milk", "completed": false }`.

Example:

```bash
curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"title":"Buy milk"}'
curl -X PATCH http://localhost:3000/api/tasks/1
curl -X DELETE http://localhost:3000/api/tasks/1
```
