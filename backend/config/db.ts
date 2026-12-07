import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;

        if (!mongoURI) {
            throw new Error("MONGO_URI is not defined");
        }

        const conn = await mongoose.connect(mongoURI);

        console.log(`MongoDB connected ${conn.connection.host}`);

    } catch (err) {
        console.log(err);
        process.exit(1);
    }
};