# 🚀 Episode Characters API (Backend)

A lightweight Node.js API built with **Fastify + TypeScript** that aggregates data from the Rick and Morty API and exposes a clean endpoint to retrieve all characters from a given episode.

---

## ✨ Features

- ⚡ Fast and lightweight API using **Fastify**
- 🔒 End-to-end validation with **Zod**
- 🔁 Aggregates data from an external API
- 🧠 Clean architecture (Controller → Service → Infra)
- 📦 Fully typed responses
- 🧪 Unit and E2E testing with **Vitest**
- 🪵 Structured logging with **Pino**

---

## 🧱 Tech Stack

- **Node.js**
- **TypeScript**
- **Fastify**
- **Zod**
- **Vitest**
- **Tsup**
- **Pino**

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

---

### 2. Run in development mode

```bash
npm run dev
```

Server will start at:

```
http://localhost:3333
```

---

### 3. Build for production

```bash
npm run build
```

---

## 🔌 API Endpoint

### 📍 Get characters from an episode

```
GET /episode-characters/:id
```

### Example:

```
GET http://localhost:3333/episode-characters/1
```

---

## 📦 Response

### ✅ Success (200)

```json
{
  "characters": [
    {
      "id": 1,
      "name": "Rick Sanchez",
      "status": "Alive",
      "species": "Human",
      "type": "",
      "gender": "Male",
      "origin": {
        "name": "Earth (C-137)",
        "url": "..."
      },
      "location": {
        "name": "Citadel of Ricks",
        "url": "..."
      },
      "image": "...",
      "episode": ["..."],
      "url": "...",
      "created": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### ❌ Error (400)

```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "id",
      "message": "Invalid input"
    }
  ]
}
```

---

## 🧠 How It Works

### 1. Controller Layer

Handles HTTP request/response and validation:

- Validates params using Zod
- Calls service layer
- Returns formatted response

---

### 2. Service Layer

Core business logic:

- Fetches episode data
- Extracts character IDs from URLs
- Fetches all characters in a single request

```ts
const characterIds = episode.characters.map((url) => {
  const id = url.split("/").pop();
  return Number(id);
});
```

---

### 3. Infrastructure Layer

Handles external API communication:

- Calls Rick and Morty API
- Validates responses using Zod
- Normalizes response shape

---

## 🌐 External API

This service integrates with:

👉 https://rickandmortyapi.com/

### Endpoints used:

- `/episode/:id`
- `/character/:ids`

---

## ⚠️ Error Handling

- External API errors are wrapped in a custom error:
  - `RickAndMortyApiError`

- Validation errors are returned with structured details
- Ensures consistent API responses

---

## 🧪 Testing

### Run all tests

```bash
npm test
```

### Watch mode

```bash
npm run test:watch
```

### E2E tests

```bash
npm run test:e2e
```

### Coverage

```bash
npm run test:coverage
```

---

## 🪵 Logging

Uses **Pino** for structured logging.

For development, logs are formatted using:

```
pino-pretty
```

---

## 🧰 Scripts

```json
{
  "dev": "Run development server with hot reload",
  "build": "Build project using tsup",
  "test": "Run unit tests",
  "test:e2e": "Run end-to-end tests",
  "test:coverage": "Generate coverage report"
}
```
