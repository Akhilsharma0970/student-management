const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// ========================
// Load Environment Variables
// ========================
dotenv.config();


// ========================
// Database Connection
// ========================
const connectDB = require("./config/db");

connectDB();


// ========================
// Import Routes
// ========================

const authRoutes = require("./routes/authRoutes");

const adminRoutes = require("./routes/adminRoutes");

const teacherRoutes = require("./routes/teacherRoutes");

const studentRoutes = require("./routes/studentRoutes");

const attendanceRoutes = require("./routes/attendanceRoutes");

const marksRoutes = require("./routes/marksRoutes");

const teacherAttendanceRoutes = require("./routes/teacherAttendanceRoutes");




// ========================
// Initialize Express
// ========================

const app = express();




// ========================
// Middleware
// ========================

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended:true
  })
);




// ========================
// Home Route
// ========================

app.get("/", (req,res)=>{

  res.status(200).json({

    success:true,

    message:"🚀 Student Management System API is Running..."

  });

});




// ========================
// API Routes
// ========================


app.use(
  "/api/auth",
  authRoutes
);



app.use(
  "/api/admin",
  adminRoutes
);



app.use(
  "/api/teacher",
  teacherRoutes
);



app.use(
  "/api/student",
  studentRoutes
);



app.use(
  "/api/attendance",
  attendanceRoutes
);



app.use(
  "/api/marks",
  marksRoutes
);



// Teacher Attendance
app.use(
  "/api/teacher-attendance",
  teacherAttendanceRoutes
);





// ========================
// 404 Route Handler
// ========================

app.use((req,res)=>{

  res.status(404).json({

    success:false,

    message:"API Route Not Found"

  });

});





// ========================
// Global Error Handler
// ========================

app.use((err,req,res,next)=>{


  console.error(err);


  res.status(err.status || 500).json({

    success:false,

    message:
    err.message || "Internal Server Error"

  });


});





// ========================
// Start Server
// ========================

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

  console.log(
    `🚀 Server running at http://localhost:${PORT}`
  );

});