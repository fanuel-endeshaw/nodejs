// prisma.config.js
const { defineConfig, env } = require("prisma/config");
require("dotenv").config(); // Ensure your .env is loaded

module.exports = defineConfig({
  schema: "./prisma/schema.prisma",
  datasource: {
    url: env("DATABASE_URL"),
  },
  migrations: {
    path: "./prisma/migrations",
  },
});

// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();

// async function main() {
//   const newUser = await prisma.employee.create({
//     data: {
//       name: "Ethio",
//       email: "ethio@example.com",

//     },
//   });
//   console.log(newUser);
// }

// main()
//   .catch(e => console.error(e))
//   .finally(async () => await prisma.$disconnect());
