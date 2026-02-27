import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => console.log("Database Connected"));
    mongoose.connection.on('error', (err) => console.log("Database connection error:", err));

    // Connect to MongoDB with SSL options
    await mongoose.connect(process.env.MONGO_URI, {
      ssl: true,
      retryWrites: true,
      w: 'majority',
    });

  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1); // exit server if DB connection fails
  }
};

export default connectDB;
