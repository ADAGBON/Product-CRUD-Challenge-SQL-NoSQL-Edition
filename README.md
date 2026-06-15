# Product CRUD Challenge — SQL & NoSQL Edition

A Node.js REST API that implements full CRUD operations for a **Product** resource using two different database systems side by side:

- **MongoDB** via Mongoose (NoSQL)
- **MySQL** via mysql2 (SQL)

Both implementations expose identical endpoints under separate route prefixes, making it easy to compare how the same logic is expressed in each database paradigm.

---

## Project Structure

```
├── .env                      # Environment variables (credentials, ports)
├── package.json
├── server.js                 # Entry point — connects DBs and registers routes
├── config/
│   ├── mongoDb.js            # Mongoose connection
│   └── mysql.js              # mysql2 connection pool
├── models/
│   ├── Product.js            # Mongoose schema & model
│   └── initMySQL.js          # Creates MySQL products table on startup
├── controllers/
│   ├── NoSQLcontroller.js    # CRUD handlers using Mongoose
│   └── SQLcontroller.js      # CRUD handlers using parameterized SQL
└── routes/
    ├── noSQLroutes.js        # Mounts NoSQL controller on express Router
    └── SQLroutes.js          # Mounts SQL controller on express Router
```

---

## Product Schema

| Field      | Type    | Required | Default |
|------------|---------|----------|---------|
| id         | auto    | —        | auto-generated |
| name       | String  | Yes      | — |
| price      | Number  | Yes      | — |
| category   | String  | No       | null |
| inStock    | Boolean | No       | `true` |

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A running **MongoDB** instance (local or Atlas)
- A running **MySQL** instance (v8+ recommended)

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the `.env` file and fill in your credentials:

```env
# MongoDB
MONGO_URI=mongodb://localhost:27017/products_db

# MySQL
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=yourpassword
MYSQL_DATABASE=products_db

# Server
PORT=3000
```

### 3. Create the MySQL database

The **table** is created automatically on server start, but the **database** must exist first:

```sql
CREATE DATABASE products_db;
```

### 4. Start the server

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

---

## API Reference

Both route groups share the same five endpoints. Swap the prefix to target a different database.

| Prefix | Database |
|--------|----------|
| `/mongo/products` | MongoDB (Mongoose) |
| `/sql/products` | MySQL (mysql2) |

### POST `/products` — Create a product

**Request body:**
```json
{
  "name": "Wireless Headphones",
  "price": 49.99,
  "category": "Electronics",
  "inStock": true
}
```

**Response `201`:**
```json
{
  "_id": "665f1a2b3c4d5e6f7a8b9c0d",
  "name": "Wireless Headphones",
  "price": 49.99,
  "category": "Electronics",
  "inStock": true
}
```

---

### GET `/products` — Get all products

**Response `200`:**
```json
[
  { "id": 1, "name": "Wireless Headphones", "price": 49.99, ... },
  { "id": 2, "name": "USB-C Cable", "price": 9.99, ... }
]
```

---

### GET `/products/:id` — Get one product

```
GET /mongo/products/665f1a2b3c4d5e6f7a8b9c0d
GET /sql/products/1
```

**Response `200`:**
```json
{
  "id": 1,
  "name": "Wireless Headphones",
  "price": 49.99,
  "category": "Electronics",
  "inStock": true
}
```

**Response `404`:**
```json
{ "error": "Product not found" }
```

---

### PUT `/products/:id` — Update a product

Send only the fields you want to change. Omitted fields keep their current value.

**Request body:**
```json
{
  "price": 39.99,
  "inStock": false
}
```

**Response `200`:** returns the updated product.

---

### DELETE `/products/:id` — Delete a product

**Response `200`:**
```json
{
  "message": "Product deleted",
  "product": { ... }
}
```

---

## Key Differences: NoSQL vs SQL

| Aspect | MongoDB (Mongoose) | MySQL (mysql2) |
|--------|--------------------|----------------|
| Schema definition | `mongoose.Schema` in JS | `CREATE TABLE` SQL |
| Create | `Product.create(data)` | `INSERT INTO ... VALUES (?, ?)` |
| Read all | `Product.find()` | `SELECT * FROM products` |
| Read one | `Product.findById(id)` | `SELECT * FROM products WHERE id = ?` |
| Update | `Product.findByIdAndUpdate(id, data)` | `UPDATE products SET ... WHERE id = ?` |
| Delete | `Product.findByIdAndDelete(id)` | `DELETE FROM products WHERE id = ?` |
| ID type | ObjectId (hex string) | Auto-increment integer |
| Parameterization | N/A (Mongoose handles sanitization) | `?` placeholders prevent SQL injection |
