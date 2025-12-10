const express = require('express')
const Mongoose = require('mongoose')
const cors = require("cors")
const dotenv = require("dotenv")
dotenv.config()
const app = express()
app.use(express.json()) //intermidate of front-end and back-end 
app.use(cors())
//---------------- DB ------------------
const connectDB = async () => {
    try {
        await Mongoose.connect(process.env.MONGO_URI)
        console.log('DB connected')
    } catch (e) {
        console.log(e.message)

    }
}
// ---------------- START SERVER ----------------
app.listen(5000, () => {
    connectDB();
    console.log("server is running on port 5000");
});

//mongodb+srv://sara:sara1234@cluster0.zyvsw19.mongodb.net/ 

