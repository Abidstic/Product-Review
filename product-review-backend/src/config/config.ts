import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();


export const connectDB=async()=>{
    try {
        const mongoURI=process.env.MONGO_URI;
        if(!mongoURI){
            throw new Error('Mongo Uri is not established');
        }
        await mongoose.connect(mongoURI);
        console.log("MongoDB connected Successfully");
    } catch (error) {
        console.error('MongoDB connection error:', error);
            process.exit(1);
    }
}