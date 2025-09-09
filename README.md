## Project Structure

```
src/
├── db/                 # Database configuration and schema
├── effects/           # Effect-based business logic
│   ├── products/     # Product-related effects
│   └── stores/       # Store-related effects
├── lib/              # Shared libraries (auth, etc.)
├── services/         # Core services (Database, Logger, etc.)
├── trpc/             # tRPC router and procedures
│   ├── middleware/   # Auth and validation middleware
│   └── procedures/   # API endpoint implementations
└── utils/            # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd learning-api
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npm run db:generate
npm run db:migrate
```

4. Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the project for production
- `npm run start` - Start the production server
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio for database management
- `npm run db:push` - Push schema changes to database
- `npm run db:reset` - Reset the database
- `npm run db:backup` - Backup the database

## API Endpoints

The API follows tRPC conventions with the following main routers:

- **Stores**: Create, read, update, and delete stores
- **Products**: Manage products within stores (requires store ownership)
- **Auth**: User authentication and session management

## Database Schema

The application uses SQLite with the following main entities:

- **Users**: User accounts and authentication
- **Stores**: Store entities owned by users
- **Products**: Products belonging to stores

## Authentication

The API uses Better Auth for authentication. Users must be authenticated to:
- Create, update, or delete stores
- Manage products within their stores
- Access protected endpoints
