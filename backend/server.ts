import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.ts';
import authRoutes from "./routes/auth.ts"

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());

app.use("/api/users", authRoutes)

const startServer = async () => {
    await connectDB();

    app.listen(PORT, ()=>{
    console.log(`Server started at port ${PORT}`)
    });
};

startServer();