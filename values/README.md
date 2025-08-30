# E-commerce Catalog Management System

A fullstack application for managing products and variants in an e-commerce catalog with automatic indexing and SKU code generation.

## Architecture

### Tech Stack
- **Frontend**: Next.js (React)
- **Backend**: NestJS (REST API)
- **Database**: PostgreSQL
- **Authentication**: JWT (HTTP Bearer)

### Project Structure
```
/
├── backend/           # NestJS REST API
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/           # JWT authentication
│   │   │   ├── products/       # Products CRUD
│   │   │   └── variants/       # Variants CRUD
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
├── frontend/          # Next.js application
│   ├── src/
│   │   ├── components/         # UI components
│   │   ├── contexts/          # Auth context
│   │   └── app/
│   └── package.json
├── docker-compose.yml  # PostgreSQL service (optional)
├── .env.example       # Environment variables template
└── docs/UserGuide.pdf # End-user manual
```

### Database Schema
- **Products**: id (UUID), name, index (sequential 1..N), createdBy
- **Variants**: id (UUID), name, productId, index (sequential 1..M per product), skuCode, createdBy
- **Users**: id (UUID), username, password (for authentication)

### Business Logic
- **Indexing**: Products maintain sequential indices (1,2,3...) with no gaps
- **Cascading**: Deleting a product removes all its variants and reindexes remaining products
- **SKU Codes**: Auto-generated as `{productIndex}_{variantIndex}` (e.g., "1_2", "3_1")

## API Endpoints

### Authentication
- `POST /auth/login` - Login with username/password, returns JWT

### Products
- `GET /products` - List all products
- `POST /products` - Create new product
- `GET /products/:id` - Get product by ID
- `PATCH /products/:id` - Update product
- `DELETE /products/:id` - Delete product (cascades to variants)

### Variants
- `GET /variants` - List all variants (supports query params)
- `GET /variants?productId={id}` - Filter by product
- `GET /variants?search={term}` - Search by name or SKU code
- `GET /variants?createdBy={user}` - Filter by creator
- `POST /variants` - Create new variant
- `GET /variants/:id` - Get variant by ID
- `PATCH /variants/:id` - Update variant
- `DELETE /variants/:id` - Delete variant

## Setup & Run

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Git



### Manual Setup (Existing PostgreSQL)

1. **Clone and setup**
```bash
git clone <your-repo-url>
cd <project-folder>
```

2. **Create database**
```sql
CREATE DATABASE ecommerce_catalog;
```

3. **Configure environment**
```
# Edit backend/.env with your PostgreSQL connection details:
# DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce_catalog"
# JWT_SECRET="your-secret-key"
```

4. **Install and run backend**
```bash
cd backend
npm install
npm run start:dev
```

5. **Install and run frontend** (in new terminal)
```bash
cd frontend
npm install
npm run dev
```

### Database Migration & Seeding

- **No manual migrations needed**: TypeORM auto-creates tables on startup (synchronize: true)
- **Test user auto-seeded**: Username `test`, Password `test`
- **Tables created automatically**: products, variants, users

## Default Credentials

- **Username**: `test`
- **Password**: `test`

## Development Commands

### Backend
```bash
cd backend
npm run start:dev     # Development server with hot reload
npm run build         # Build for production
npm run start:prod    # Run production build
```

### Frontend
```bash
cd frontend
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Run production build
```

## Environment Variables

Copy `.env.example` to `backend/.env` and configure:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce_catalog"
JWT_SECRET="your-super-secret-jwt-key-here"
```

## Features

- ✅ JWT Authentication with test user
- ✅ Products CRUD with automatic indexing
- ✅ Variants CRUD with SKU code generation
- ✅ Cascade delete with reindexing
- ✅ Search variants by name or SKU code
- ✅ Filter variants by creator
- ✅ Sort variants by index
- ✅ Responsive UI with data tables

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

### CORS Issues
- Backend automatically enables CORS for frontend
- Frontend runs on port 3000, backend on port 4000

### Authentication Issues in front end and missing parts 
- I plan to finish this by testing each endpoint well with the UI the folder structure of frontend is chaos and messy but if i would not run out of time i would plan to decompose components and use styles and do a layout well the context is out over there it helps us to know who s connected and give users acces to protected routes and documentation is still in progress and i didn t use dockercompose