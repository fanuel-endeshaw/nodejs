const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");
require("dotenv").config(); // Ensure your .env variables are loaded

// 1. Setup the PostgreSQL connection pool
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// 2. Setup the adapter
const adapter = new PrismaPg(pool);

// 3. Pass the adapter to the PrismaClient
const prisma = new PrismaClient({ adapter });

module.exports = prisma;
