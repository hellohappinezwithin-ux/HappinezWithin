import { MongoClient, Db } from 'mongodb';

class MongoDBConnection {
  private client: MongoClient | null = null;
  private db: Db | null = null;
  private connectionString: string;
  private dbName: string;

  constructor() {
    // Use MongoDB Atlas connection string from environment variables
    this.connectionString = process.env.MONGODB_URI || process.env.DATABASE_URL || 'mongodb://localhost:27017';
    this.dbName = process.env.MONGODB_DB_NAME || 'happinez-within';
  }

  async connect(): Promise<Db> {
    if (this.db && this.client) {
      return this.db;
    }

    try {
      console.log('Connecting to MongoDB...');
      this.client = new MongoClient(this.connectionString, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });

      await this.client.connect();
      this.db = this.client.db(this.dbName);
      
      console.log(`Successfully connected to MongoDB database: ${this.dbName}`);
      
      // Create indexes for better performance
      await this.createIndexes();
      
      return this.db;
    } catch (error) {
      console.error('Failed to connect to MongoDB:', error);
      throw error;
    }
  }

  private async createIndexes(): Promise<void> {
    if (!this.db) return;

    try {
      // Users collection indexes
      await this.db.collection('users').createIndex({ id: 1 }, { unique: true });
      await this.db.collection('users').createIndex({ email: 1 }, { unique: true, sparse: true });

      // Form responses collection indexes
      await this.db.collection('form_responses').createIndex({ id: 1 }, { unique: true });
      await this.db.collection('form_responses').createIndex({ type: 1 });
      await this.db.collection('form_responses').createIndex({ userId: 1 });
      await this.db.collection('form_responses').createIndex({ createdAt: -1 });

      // Contact submissions collection indexes
      await this.db.collection('contact_submissions').createIndex({ id: 1 }, { unique: true });
      await this.db.collection('contact_submissions').createIndex({ email: 1 });
      await this.db.collection('contact_submissions').createIndex({ submittedAt: -1 });

      // Webinars collection indexes
      await this.db.collection('webinars').createIndex({ id: 1 }, { unique: true });
      await this.db.collection('webinars').createIndex({ date: 1 });
      await this.db.collection('webinars').createIndex({ isActive: 1 });

      // Webinar registrations collection indexes
      await this.db.collection('webinar_registrations').createIndex({ id: 1 }, { unique: true });
      await this.db.collection('webinar_registrations').createIndex({ webinarId: 1 });
      await this.db.collection('webinar_registrations').createIndex({ email: 1 });

      // Sessions collection indexes
      await this.db.collection('sessions').createIndex({ sid: 1 }, { unique: true });
      await this.db.collection('sessions').createIndex({ expire: 1 }, { expireAfterSeconds: 0 });

      console.log('MongoDB indexes created successfully');
    } catch (error) {
      console.error('Error creating MongoDB indexes:', error);
    }
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.close();
      this.client = null;
      this.db = null;
      console.log('Disconnected from MongoDB');
    }
  }

  getDb(): Db {
    if (!this.db) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.db;
  }

  isConnected(): boolean {
    return this.client !== null && this.db !== null;
  }
}

// Export singleton instance
export const mongoConnection = new MongoDBConnection();
export const connectToMongoDB = () => mongoConnection.connect();
export const getMongoDb = () => mongoConnection.getDb();

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoConnection.disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await mongoConnection.disconnect();
  process.exit(0);
});