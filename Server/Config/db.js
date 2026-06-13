const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Mongo URI exists:", !!process.env.MONGO_URI);

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options help with stability in some network environments
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Error!");
    console.error("Check your IP whitelist in Atlas and your DNS settings.");
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectDB;