# Database Management Guide

This project uses **manual database management** with Drizzle ORM for learning purposes.

## 🗄️ Current Setup

- **Database**: SQLite (`sqlite.db`)
- **ORM**: Drizzle ORM with Better SQLite3
- **Auth Tables**: Auto-created by Better Auth
- **Custom Tables**: `stores`, `products`

## 📋 Available Commands

### **Database Operations**
```bash
npm run db:backup    # Backup current database
npm run db:reset     # Delete database (will be recreated on next start)
```

## 🔄 Manual Migration Workflow

When you need to change the database schema:

### **1. Modify Schema**
Edit `src/db/schema.ts` with your changes.

### **2. Choose Migration Strategy**

**Option A: Generate Migration (Recommended)**
```bash
npm run db:generate  # Creates migration file
npm run db:migrate   # Applies migration
```

## 🏗️ Database Structure

### **Auth Tables (Auto-created by Better Auth)**
- `user` - User accounts
- `session` - User sessions  
- `account` - OAuth accounts
- `verification` - Email verification

### **Custom Tables (Your Business Logic)**
- `stores` - User-owned stores
- `products` - Products within stores

## 🔍 Database Inspection

### **Command Line**
```bash
sqlite3 sqlite.db
.tables              # List all tables
.schema stores       # Show table schema
SELECT * FROM stores LIMIT 5;  # Query data
```

### **GUI Tool**
```bash
npm run db:studio    # Opens Drizzle Studio in browser
```