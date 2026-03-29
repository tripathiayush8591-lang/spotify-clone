import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDb from "./database/db.js";
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";


const app = express();

//using middlewares
app.use(cookieParser());
app.use(express.json());


const port = process.env.PORT;

app.use("/api/users", userRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    connectDb();
});