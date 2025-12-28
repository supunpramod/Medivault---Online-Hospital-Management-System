import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
app.use(cors()); // සෑම request එකකටම allow කරයි
// middleware
app.use(express.json());

// routes  // apiendpoints
app.use("/api/users", userRoutes); 
app.use("/api/appointments", appointmentRoutes);
app.use(cors({ origin: "http://localhost:3000" }));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(process.env.MONGO_URI);

});
