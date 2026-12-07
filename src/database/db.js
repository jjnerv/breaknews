import mongoose from "mongoose";

const connectDatabase = () => {
    console.log("Wait connecting to database... ");
    const dbURI = process.env.DATABASE_URI;

    console.log("Database URI:", dbURI);

    mongoose.connect(dbURI).then(() => {
        console.log("Database connected successfully");
    }).catch((error) => {
        console.error("Database connection error:", error);
    });
};

export default connectDatabase;