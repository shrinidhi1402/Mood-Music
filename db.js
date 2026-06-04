require('dotenv').config();

const { MongoClient } = require('mongodb');

const DEFAULT_URI = 'mongodb://localhost:27017';
const DEFAULT_DB_NAME = 'moodmusic';
const DEFAULT_CONNECT_RETRIES = 10;
const DEFAULT_RETRY_DELAY_MS = 3000;

let client;
let database;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function connectToDatabase() {
  if (database) {
    return database;
  }

  const mongoUri = process.env.MONGODB_URI || DEFAULT_URI;
  let lastError;

  for (let attempt = 1; attempt <= DEFAULT_CONNECT_RETRIES; attempt += 1) {
    try {
      client = new MongoClient(mongoUri);
      await client.connect();
      break;
    } catch (error) {
      lastError = error;

      if (attempt === DEFAULT_CONNECT_RETRIES) {
        throw lastError;
      }

      console.warn(
        `MongoDB connection attempt ${attempt}/${DEFAULT_CONNECT_RETRIES} failed. Retrying in ${DEFAULT_RETRY_DELAY_MS}ms...`
      );
      await wait(DEFAULT_RETRY_DELAY_MS);
    }
  }

  database = client.db(process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME);
  await database.collection('user_states').createIndex({ profileId: 1 }, { unique: true });

  return database;
}

async function getCollection(name) {
  const db = await connectToDatabase();
  return db.collection(name);
}

function getDatabaseName() {
  return process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;
}

function getMongoUri() {
  return process.env.MONGODB_URI || DEFAULT_URI;
}

module.exports = {
  connectToDatabase,
  getCollection,
  getDatabaseName,
  getMongoUri
};
