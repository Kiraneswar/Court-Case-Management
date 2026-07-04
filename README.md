# Court Case Management System (CCMS)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Frontend](https://img.shields.io/badge/frontend-React%20%7C%20Vite-61DAFB.svg)
![Backend](https://img.shields.io/badge/backend-FastAPI-009688.svg)
![Database](https://img.shields.io/badge/database-PostgreSQL-336791.svg)

A production-ready Court Case Management System designed to streamline legal workflows. This system provides comprehensive tools for case tracking, document management, hearing scheduling, and role-based access control for court administrators, judges, lawyers, and clients.

## 🌟 Features

- **Role-Based Access Control (RBAC)**: Secure access tailored for Admins, Judges, Lawyers, and Clients.
- **Case Management**: Complete CRUD operations for cases, including status tracking and assignments.
- **Document Management**: Secure file upload and retrieval system linked to specific cases.
- **Hearing Scheduling**: Interactive calendar view for scheduling and managing court hearings.
- **Audit Logging**: Comprehensive tracking of all critical system actions (logins, updates, uploads).
- **Reporting**: Generation of system and case reports.

## 🏗️ Architecture

The CCMS is built with a modern, decoupled architecture:

- **Frontend**: React + Vite + TypeScript (Styled with TailwindCSS)
- **Backend**: FastAPI + Python
- **Database**: PostgreSQL (managed via SQLAlchemy)
- **Authentication**: JWT (JSON Web Tokens)

*Note: The frontend communicates exclusively with the backend via REST APIs and never accesses the database directly.*

## 📂 Project Structure

```
software_project/
├── frontend/          # React + Vite application
├── backend/           # FastAPI application
├── database/          # Database scripts and schemas
├── project.md         # Overall project specifications
├── frontend.md        # Frontend guidelines
├── backend.md         # Backend guidelines
└── database.md        # Database schema definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- Python (3.9+)
- PostgreSQL

### 1. Database Setup
Ensure PostgreSQL is running and create a database for the project. The schema relies on UUIDs and foreign keys across tables like `users`, `cases`, `documents`, and `hearings`. See `database.md` for full schema details.

### 2. Backend Setup
The backend runs on `http://localhost:8000`.

```bash
cd backend
# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`

# Install dependencies
pip install -r requirements.txt

# Set up environment variables (.env)
# DATABASE_URL=postgresql://user:password@localhost/dbname
# JWT_SECRET=your_secret_key

# Run the server
uvicorn main:app --reload --port 8000
```

### 3. Frontend Setup
The frontend runs on `http://localhost:5173`.

```bash
cd frontend
# Install dependencies
npm install

# Set up environment variables (.env)
# VITE_API_URL=http://localhost:8000

# Start the development server
npm run dev
```

## 🔐 Security & Authentication
- Passwords are securely hashed before storage.
- All API endpoints (except login/signup) require a valid JWT token sent in the `Authorization: Bearer <token>` header.
- Strict RBAC enforcement at the backend level ensures users can only access permitted resources (e.g., Lawyers can only view their own cases).

## 🤝 Contributing
Contributions, issues, and feature requests are welcome. Please ensure that you follow the established architectural guidelines documented in the respective `.md` files before submitting a pull request.

## 📝 License
This project is licensed under the MIT License.
