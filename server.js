import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoute from "./route/user.route.js";

const app = express();

dotenv.config();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
     res.status(200).json({ message: "Hello World" });
});

app.use("/api/user", userRoute);


// Environmental variables
const PORT = process.env.PORT;
const MongoUrl = process.env.MONGO_URL;

//Connect Database and running server
const connectDB = async (req, res) => {
     try {
          await mongoose.connect(MongoUrl);
          console.log("Database is connected successfully");

          app.listen(PORT, () => {
               console.log("Server is running in Port " + PORT)
          });
     } catch (error) {
          console.log(error.message);
     }
};

connectDB();