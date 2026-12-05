// username = dfordurgesh05_db_user
// pass = t1Dv6nCQHShe82sj


import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";

// Initialize Express App
const app = express()

// connect Database
await connectDB()


// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send("Server is running"))
app.use('/api/user', userRouter)  //uupdated user Routes
app.use('/api/owner', ownerRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))






