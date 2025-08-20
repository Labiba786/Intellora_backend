// const mongoose = require('mongoose');

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGODB_URI_TEST);
//     } catch (error) {
//         console.error('Error connecting to test database:', error);
//         process.exit(1);
//     }
// };

// const disconnectDB = async () => {
//     try {
//         await mongoose.connection.close();
//     } catch (error) {
//         console.error('Error closing database connection:', error);
//     }
// };

// module.exports = { connectDB, disconnectDB };

const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongoServer;

const connectDB = async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
};

module.exports = { connectDB, disconnectDB };
