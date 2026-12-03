import express from "express";
import dotenv from "dotenv";
import connectDb from "./db/connect.js";
import authRoute from "./routes/authRoutes.js";
import userRoute from "./routes/userRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5500;

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status : "true",
        message : "health is good"
    })
})


// authentication
app.use("/api/auth", authRoute)

// users
app.use("/api/users", userRoute)


app.listen(PORT , () => {
    console.log(`Server is listening on port ${PORT}`);
    connectDb()
})