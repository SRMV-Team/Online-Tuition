const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors"); // ⬅️ Import cors
const connectDB = require("./config/db");


// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Enable CORS for frontend at localhost:3000
app.use(cors({
  origin: "http://localhost:3000", // or "*" for public access
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true
}));

// Middleware to parse JSON
app.use(express.json());

// Sample route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes); 

const studentRoutes = require("./routes/studentRoutes");
app.use('/api/student', studentRoutes);

const teacherRoutes = require('./routes/teacherRoutes');
app.use('/api/teacher', teacherRoutes);

const LoginRoute = require('./routes/LoginRoute');
app.use('/api/auth', LoginRoute);

const subjectRoutes = require('./routes/subjectRoutes');
app.use('/api/subjects', subjectRoutes);

app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});




