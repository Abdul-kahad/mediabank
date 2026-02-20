const mongoose = require("mongoose")

const dbConnection = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to mongoDB")
  } catch (error) {
    console.log(`Error connecting to mongoDB: ${error}`)
    process.exit(1)
  }
}

module.exports = dbConnection