import { Db, MongoClient } from 'mongodb';

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.MONGODB_DB_NAME || 'react-native-auth';

export const mongoClient = new MongoClient(mongoUri);
export const mongoDb: Db = mongoClient.db(dbName);

let connectPromise: Promise<MongoClient> | null = null;

export function ensureMongoConnected() {
  if (!connectPromise) {
    connectPromise = mongoClient.connect();
  }
  return connectPromise;
}
