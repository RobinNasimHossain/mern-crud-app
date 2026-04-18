const mongoose = require('mongoose');

mongoose.set('strictQuery', true);

// Cached connection for serverless (Vercel) cold starts.
let cachedPromise = global.__mongoConnPromise || null;

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_crud_app';

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 10000 })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}/${m.connection.name}`);
        return m.connection;
      })
      .catch((err) => {
        cachedPromise = null;
        global.__mongoConnPromise = null;
        throw err;
      });
    global.__mongoConnPromise = cachedPromise;
  }

  return cachedPromise;
};

module.exports = connectDB;
