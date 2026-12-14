const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    // Connect Database
    await connectDB();

    // Check if admin already exists
    const adminExists = await User.findOne({
      email: "admin@gmail.com",
    });

    if (adminExists) {
      console.log("✅ Admin already exists.");
      process.exit();
    }

    // Create Admin
    await User.create({
      name: "Admin",
      email: "admin@gmail.com",
      password: "admin123",
      role: "admin",
    });

    console.log("🎉 Admin created successfully!");
    console.log("================================");
    console.log("Email    : admin@gmail.com");
    console.log("Password : admin123");
    console.log("================================");

    process.exit();
  } catch (error) {
    console.error("❌ Error creating admin:");
    console.error(error);
    process.exit(1);
  }
};

createAdmin();