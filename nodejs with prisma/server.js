const http = require("http");
require("dotenv").config();
const express = require("express");
const prisma = require("./middleware/postgresDB");
const auth_filter = require("./middleware/AuthToken");
const user_route = require("./routes/user.routes");
require("dotenv").config(); // Ensure your .env variables are loaded

const app = express();
app.use(express.json());
app.use(user_route)




app.listen(3000, () => console.log("started sfully"));
