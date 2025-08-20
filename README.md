# 🖥️ Intellora - A modular and production-ready Node.js + Express backend for managing IoT devices.

## 📌 Overview
A modular, scalable **Node.js + Express backend** for device management and user authentication, built with best practices (MVC structure, middleware, validation, testing, and Docker).

---

## 🚀 Features

- User authentication with JWT (login/signup).

- Device CRUD operations (add, list, update, delete).

- Middleware for authentication, validation, and device ownership checks.

- MongoDB integration with Mongoose models.

- Request validation with Joi.

- Unit testing with Jest & Supertest.

- Dockerized for easy deployment.

---

## 🧰 Tech Stack  

| Layer           | Technologies                           |
|-----------------|----------------------------------------|
| **Backend**     | Node.js, Express.js                    |
| **Database**    | MongoDB (Mongoose ORM)                 |
| **Auth**        | JWT Authentication                     |
| **Validation**  | Joi                                    |
| **Architecture**| Clean architecture (Controllers, Services, Models) |
| **Testing**     | Jest                                   |
| **Deployment**  | Docker                                 |

---

## 🚀 Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/intellora.git
cd intellora
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
```bash
Create a .env file in the root directory:

PORT=5000
MONGO_URI=mongodb://localhost:27017/intellora
JWT_SECRET=your_jwt_secret
```

### 4. Run Server
```bash
node src/server.js
```

### 5. Run Tests
```bash
npm test
```

### 6. Run with Docker
* Build Image

  ```bash
  docker build --no-cache -t intellora-backend .
  ```
* Run Container over image

  ```bash
  docker run --env-file .env -p 5050:5000 intellora-backend
  ```

---

## 📡 API Documentation

### **Authentication**

- POST /auth/register → Register a user.

- POST /auth/login → Login and receive JWT.

**Devices**

- POST /devices → Register new device.

- GET /devices → List all devices for logged-in user.

- GET /devices/:id → Get device details.

- PATCH /devices/:id → Update device.

- DELETE /devices/:id → Delete device.

**Data & Analytics**

- POST /devices/:id/logs → Create log entry.

- GET /devices/:id/logs?limit=10 → Fetch last 10 logs.

- GET /devices/:id/usage?range=24h → Get aggregated usage stats.

## 📂 Folder Structure

```bash
Intellora_backend/
├── .env                  # Environment variables
├── .dockerignore         # Docker exclusions
├── Dockerfile            # Docker build instructions
├── jest.config.js        # Jest configuration
├── package.json
├── package-lock.json
├── src/
│   ├── app.js            # Express app setup
│   ├── config/           # DB + environment configs
│   ├── controllers/      # Route handlers
│   ├── models/           # Mongoose/Postgres models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth, validation, device ownership
│   ├── validators/       # Joi/Zod validation schemas
│   ├── services/         # Business logic
│   ├── jobs/             # Background jobs (e.g. auto-deactivate devices)
│   └── tests/            # Jest unit/integration tests
 ```

---

## 📋 Technical Requirements

- **Authentication** → JWT-based.

- **Device Ownership** → Middleware ensures users can only access their own devices.

- **Validation** → Request body and query validated with Joi.

- **Rate Limiting** → 100 requests/minute per user.

- **Background Job** → Auto-deactivate device if last_active_at > 24h.

---

## 🔬 Advanced Requirements (Bonus)

✅ Rate limiting (100 req/min per user).

✅ Background job: Auto-deactivate inactive devices.

✅ Unit tests (Jest).

✅ Dockerized setup.

---

## 📑 Assumptions Made

1. Each device belongs to exactly one user.

2. Log data is append-only (cannot be modified).

3. Usage analytics are based on createdAt timestamps.

4. Devices inactive for >24h are auto-deactivated by a background job.

---

## 📦 Postman Collection

A Postman collection is provided in the repository:
Intellora API.postman_collection.json


--- 

## 📜 License

This project is licensed under the MIT License.

See the [LICENSE](./LICENSE) file for more details.

You’re free to use, modify, and distribute with attribution.

---

## 📬 Contact

Have ideas, feedback, or questions?

📧 Email: labibanajmee09@gmail.com

🔗 Github: https://github.com/Labiba786

---

