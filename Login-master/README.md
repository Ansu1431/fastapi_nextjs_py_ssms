# Login System - Modular Monolith

A full-stack authentication system built with **Next.js** frontend and **FastAPI** backend, following modular monolith architecture principles.

## 🚀 Features

- **User Authentication** - Login, registration, and JWT-based authentication
- **Modular Architecture** - Clean separation of concerns with domain-driven design
- **Full-Stack TypeScript** - Type safety across frontend and shared modules
- **Modern UI** - Next.js 15 with Tailwind CSS
- **Fast API Backend** - Python FastAPI with async support
- **Database Integration** - SQL Server support with connection pooling

## 🏗️ Architecture

```
├── frontend/          # Next.js application
├── backend/           # FastAPI application  
├── modules/           # Shared business logic
│   ├── auth/         # Authentication module
│   ├── user/         # User management module
│   └── shared/       # Common utilities and types
└── database.sql      # Database schema
```

## 📋 Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 8.0.0
- **Python** >= 3.8
- **SQL Server** (or compatible database)

## ⚡ Quick Start

### 1. Clone Repository

```bash
git clone <repository-url>
cd Login
```

### 2. Install Frontend Dependencies

```bash
npm run install:all
```

### 3. Setup Python Virtual Environment

```bash
npm run setup:venv
```

Or manually:
```bash
cd backend
.\setup_venv.bat
```

**Activate virtual environment:**
```bash
cd backend
venv\Scripts\activate
```

### 4. Setup Environment Variables

Copy and configure environment files:

```bash
cp .env.local.example .env.local
cp frontend/.env.local.example frontend/.env.local
```

Update the `.env.local` files with your database connection and JWT secrets.

### 5. Database Setup

Execute the SQL script in your SQL Server instance:
```sql
-- Run database.sql in SQL Server Management Studio or similar tool
```

### 6. Start Development Servers

**Option 1: Run both servers concurrently**
```bash
npm run dev:concurrent
```

**Option 2: Run servers separately**
```bash
# Terminal 1 - Frontend (http://localhost:3000)
npm run dev:frontend

# Terminal 2 - Backend (http://localhost:8000)
npm run dev:backend
```

## 🛠️ Available Scripts

### Root Level
- `npm run dev` - Start frontend development server
- `npm run dev:concurrent` - Start both frontend and backend
- `npm run setup:venv` - Setup Python virtual environment
- `npm run build` - Build frontend for production
- `npm run type-check` - Type check all TypeScript files
- `npm run format` - Format code with Prettier

### Frontend Specific
- `npm run dev:frontend` - Start Next.js dev server
- `npm run build:frontend` - Build Next.js app
- `npm run lint` - Run ESLint

### Backend Specific
- `npm run dev:backend` - Start FastAPI dev server (auto-activates venv)
- Manual activation: `cd backend && venv\Scripts\activate`

### Modules
- `npm run module:build` - Compile TypeScript modules
- `npm run module:watch` - Watch and compile modules

## 📁 Project Structure

### Frontend (`/frontend`)
- **Next.js 15** with App Router
- **Tailwind CSS** for styling
- **TypeScript** for type safety
- **Axios** for API communication

### Backend (`/backend`)
- **FastAPI** with async support
- **JWT authentication**
- **SQL Server integration**
- **Pydantic** for data validation

### Modules (`/modules`)
- **auth/** - Authentication logic and controllers
- **user/** - User management and repository
- **shared/** - Common types, constants, and utilities

## 🔧 Configuration

### Environment Variables

Create `.env.local` files with:

```env
# Database
DATABASE_URL=your_database_connection_string

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_ALGORITHM=HS256
JWT_EXPIRATION=24h

# API
API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PRICE_ID=price_...

# Stripe backend
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:3000
```

## 🚀 Deployment

### Frontend
```bash
npm run build:frontend
npm run start
```

### Backend
```bash
cd backend
venv\Scripts\activate
uvicorn main:app --host 0.0.0.0 --port 8000
```

## 🧪 Development

### Type Checking
```bash
npm run type-check
```

### Code Formatting
```bash
npm run format
```

### Linting
```bash
npm run lint:fix
```

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and type checking
5. Submit a pull request

## 📄 License

This project is private and proprietary.

---

**Tech Stack**: Next.js • FastAPI • TypeScript • Python • SQL Server • Tailwind CSS