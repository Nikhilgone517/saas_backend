# ⚙️ Mini-SaaS Task Manager (REST API)

This is the backend API for the Mini-SaaS Task Manager. It is a secure, Node.js-based REST API that utilizes a PostgreSQL database to manage users and their isolated task data.

### 🔗 Project Links
* **Frontend Repository:** [https://github.com/Nikhilgone517/saas_frontend]
* **Live Frontend App:** [https://saas-frontend-gamma-ten.vercel.app/]


---

## 💻 Tech Stack
* **Server:** Node.js & Express.js
* **Database:** PostgreSQL (Hosted on Neon)
* **ORM:** Sequelize
* **Security:** `bcryptjs` (Password hashing), `jsonwebtoken` (Auth), `express-validator` (Input sanitization), `cors` (Cross-Origin Resource Sharing)

---

## 🛣️ API Endpoints

All `/api/tasks` routes are protected and require a valid JWT `Bearer` token in the `Authorization` header.

| HTTP Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Creates a new user | ❌ |
| `POST` | `/api/auth/login` | Authenticates user & returns JWT | ❌ |
| `GET` | `/api/tasks` | Fetches all tasks for the logged-in user | 🔒 Yes |
| `POST` | `/api/tasks` | Creates a new task | 🔒 Yes |
| `PUT` | `/api/tasks/:id` | Updates a task's status | 🔒 Yes |
| `DELETE`| `/api/tasks/:id` | Deletes a task | 🔒 Yes |

---

## 🛠️ Local Installation & Setup

To run this API locally:

1. **Clone and Install:**
   ```bash
   git clone [Paste Your Backend Repo URL]
   cd saas-backend
   npm install
2. Environment Variables:
   Create a .env file in the root directory:
   ``` code snippet
    PORT=5000
    DATABASE_URL=your_postgresql_connection_string
    JWT_SECRET=your_secret_key
3. Start the server:
  ```Bash
  npm run dev
