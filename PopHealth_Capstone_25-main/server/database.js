const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            retryWrites: false,
            ssl: true   
        });
        console.log('Connected to Azure Cosmos DB (MongoDB API)');
    } catch (error) {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    }
};

module.exports = connectDB;


// Connects to MongoDB Atlas cluster using Mongoose.
// The connection string includes the username, password, and database name.
// const connectDB = async () => {
//     try {
//         await mongoose.connect("mongodb+srv://hrudhaiu:Huskies2004@rdshuskycluster.c9usz.mongodb.net/?retryWrites=true&w=majority&appName=RDSHuskyCluster", {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log('MongoDB Connected...');
//     } catch (error) {
//         console.error('MongoDB connection failed:', error);
//         process.exit(1);
//     }
// };
