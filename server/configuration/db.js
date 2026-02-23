import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DataBase Connected Successfully")
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}