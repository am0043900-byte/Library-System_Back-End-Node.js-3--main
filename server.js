require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");

app.use("/api/authors", authorRoutes);
app.use("/api/books", bookRoutes);

async function connectDB() {
    try {
        const mongoURI = await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected to MongoDB");
  
    }catch (error) {
        console.error("Failed to connect to MongoDB: " + error.message);
        process.exit(1);
    }

}

connectDB();





const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})