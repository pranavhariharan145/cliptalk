import mongoose from "mongoose"
// establish mongo connection

export const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        console.log("Mongo is connected: " + (conn.connection.host))
    }
    catch (error)
    {
        console.log("Mongo connection error:", error)
    }
}
export default connectDB;