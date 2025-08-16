const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/rooms", require("./src/routes/rooms"));
app.use("/api/bookings", require("./src/routes/bookings"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
