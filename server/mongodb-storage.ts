import { Db, Collection } from 'mongodb';
import { nanoid } from 'nanoid';
import { 
  MongoUser, 
  MongoFormResponse, 
  MongoContactSubmission, 
  MongoWebinar, 
  MongoWebinarRegistration,
  COLLECTIONS,
  mongoUserSchema,
  mongoFormResponseSchema,
  mongoContactSubmissionSchema,
  mongoWebinarSchema,
  mongoWebinarRegistrationSchema
} from '@shared/mongodb-schemas';
import { getMongoDb } from './mongodb';

// Unified Registration Types (mapped from existing form types)
export interface UnifiedRegistrationData {
  id: string;
  type: 'consultancy' | 'webinar' | 'course';
  fullName: string;
  email: string;
  phone: string;
  city: string;
  dateOfBirth: string;
  timeOfBirth?: string;
  placeOfBirth: string;
  gender: string;
  
  // Consultancy specific fields
  preferredMode?: string;
  preferredDay?: string;
  preferredTime?: string;
  concernCategory?: string;
  concernDescription?: string;
  
  // Webinar specific fields
  hearAbout?: string;
  motivation?: string;
  areaOfInterest?: string;
  attendedBefore?: boolean;
  receiveUpdates?: boolean;
  
  // Course specific fields
  challenges?: string;
  courseMotivation?: string;
  balanceStruggles?: string;
  courseExpectations?: string;
  learningFormat?: string;
  coachingInterest?: string;
  happinessBlocks?: string;
  desiredResults?: string;
  problemSolvingStyle?: string;
  sciencesInterest?: string;
  
  status: 'pending' | 'registered' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

// Interface for MongoDB storage operations
export interface IMongoStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<MongoUser | undefined>;
  getAllUsers(): Promise<MongoUser[]>;
  upsertUser(user: Partial<MongoUser>): Promise<MongoUser>;
  
  // Form operations
  getAllForms(): Promise<any[]>;
  getFormByType(type: string): Promise<any>;
  getAllFormResponses(): Promise<MongoFormResponse[]>;
  
  // Unified Registration operations
  createRegistration(registration: UnifiedRegistrationData): Promise<MongoFormResponse>;
  getRegistration(id: string): Promise<MongoFormResponse | undefined>;
  getAllRegistrations(): Promise<MongoFormResponse[]>;
  getRegistrationsByType(type: string): Promise<MongoFormResponse[]>;
  updateRegistration(id: string, updates: Partial<UnifiedRegistrationData>): Promise<MongoFormResponse>;
  
  // Contact operations
  submitContact(contact: Omit<MongoContactSubmission, 'id' | '_id'>): Promise<MongoContactSubmission>;
  getAllContactSubmissions(): Promise<MongoContactSubmission[]>;
  markContactResponded(id: string): Promise<MongoContactSubmission>;
  
  // Webinar operations
  createWebinar(webinar: Omit<MongoWebinar, 'id' | '_id'>): Promise<MongoWebinar>;
  getWebinar(id: string): Promise<MongoWebinar | undefined>;
  getAllWebinars(): Promise<MongoWebinar[]>;
  updateWebinar(id: string, updates: Partial<MongoWebinar>): Promise<MongoWebinar>;
  deleteWebinar(id: string): Promise<void>;
  
  // Webinar registration operations
  registerForWebinar(registration: Omit<MongoWebinarRegistration, 'id' | '_id'>): Promise<MongoWebinarRegistration>;
  getWebinarRegistrations(webinarId: string): Promise<MongoWebinarRegistration[]>;
  getAllWebinarRegistrations(): Promise<MongoWebinarRegistration[]>;
  updateWebinarRegistration(id: string, updates: Partial<MongoWebinarRegistration>): Promise<MongoWebinarRegistration>;
}

export class MongoDBStorage implements IMongoStorage {
  private db: Db;
  private users: Collection<MongoUser>;
  private formResponses: Collection<MongoFormResponse>;
  private contactSubmissions: Collection<MongoContactSubmission>;
  private webinars: Collection<MongoWebinar>;
  private webinarRegistrations: Collection<MongoWebinarRegistration>;

  constructor() {
    this.db = getMongoDb();
    this.users = this.db.collection<MongoUser>(COLLECTIONS.USERS);
    this.formResponses = this.db.collection<MongoFormResponse>(COLLECTIONS.FORM_RESPONSES);
    this.contactSubmissions = this.db.collection<MongoContactSubmission>(COLLECTIONS.CONTACT_SUBMISSIONS);
    this.webinars = this.db.collection<MongoWebinar>(COLLECTIONS.WEBINARS);
    this.webinarRegistrations = this.db.collection<MongoWebinarRegistration>(COLLECTIONS.WEBINAR_REGISTRATIONS);
  }

  // User operations
  async getUser(id: string): Promise<MongoUser | undefined> {
    try {
      const user = await this.users.findOne({ id });
      return user || undefined;
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  }

  async getAllUsers(): Promise<MongoUser[]> {
    try {
      const users = await this.users.find({}).toArray();
      return users;
    } catch (error) {
      console.error('Error getting all users:', error);
      throw error;
    }
  }

  async upsertUser(userData: Partial<MongoUser>): Promise<MongoUser> {
    try {
      const validatedUser = mongoUserSchema.parse({
        ...userData,
        updatedAt: new Date(),
      });

      const result = await this.users.findOneAndUpdate(
        { id: validatedUser.id },
        { 
          $set: validatedUser,
          $setOnInsert: { createdAt: new Date() }
        },
        { 
          upsert: true, 
          returnDocument: 'after' 
        }
      );

      if (!result) {
        throw new Error('Failed to upsert user');
      }

      return result;
    } catch (error) {
      console.error('Error upserting user:', error);
      throw error;
    }
  }

  // Unified Registration operations
  async createRegistration(registration: UnifiedRegistrationData): Promise<MongoFormResponse> {
    try {
      const formResponse: MongoFormResponse = {
        id: registration.id,
        type: registration.type,
        formData: registration,
        userId: undefined, // Set if user is authenticated
        status: registration.status,
        createdAt: registration.createdAt,
        updatedAt: registration.updatedAt,
      };

      const validatedResponse = mongoFormResponseSchema.parse(formResponse);
      
      await this.formResponses.insertOne(validatedResponse);
      return validatedResponse;
    } catch (error) {
      console.error('Error creating registration:', error);
      throw error;
    }
  }

  async getRegistration(id: string): Promise<MongoFormResponse | undefined> {
    try {
      const registration = await this.formResponses.findOne({ id });
      return registration || undefined;
    } catch (error) {
      console.error('Error getting registration:', error);
      throw error;
    }
  }

  async getAllRegistrations(): Promise<MongoFormResponse[]> {
    try {
      const registrations = await this.formResponses.find({}).sort({ createdAt: -1 }).toArray();
      return registrations;
    } catch (error) {
      console.error('Error getting all registrations:', error);
      throw error;
    }
  }

  async getRegistrationsByType(type: string): Promise<MongoFormResponse[]> {
    try {
      const registrations = await this.formResponses.find({ 
        type: type as 'consultancy' | 'webinar' | 'course' 
      }).sort({ createdAt: -1 }).toArray();
      return registrations;
    } catch (error) {
      console.error('Error getting registrations by type:', error);
      throw error;
    }
  }

  async updateRegistration(id: string, updates: Partial<UnifiedRegistrationData>): Promise<MongoFormResponse> {
    try {
      const result = await this.formResponses.findOneAndUpdate(
        { id },
        { 
          $set: { 
            ...updates, 
            updatedAt: new Date() 
          } 
        },
        { returnDocument: 'after' }
      );

      if (!result) {
        throw new Error(`Registration with id ${id} not found`);
      }

      return result;
    } catch (error) {
      console.error('Error updating registration:', error);
      throw error;
    }
  }

  // Contact operations
  async submitContact(contactData: Omit<MongoContactSubmission, 'id' | '_id'>): Promise<MongoContactSubmission> {
    try {
      const contact: MongoContactSubmission = {
        id: nanoid(),
        ...contactData,
      };

      const validatedContact = mongoContactSubmissionSchema.parse(contact);
      
      await this.contactSubmissions.insertOne(validatedContact);
      return validatedContact;
    } catch (error) {
      console.error('Error submitting contact:', error);
      throw error;
    }
  }

  async getAllContactSubmissions(): Promise<MongoContactSubmission[]> {
    try {
      const contacts = await this.contactSubmissions.find({}).sort({ submittedAt: -1 }).toArray();
      return contacts;
    } catch (error) {
      console.error('Error getting contact submissions:', error);
      throw error;
    }
  }

  async markContactResponded(id: string): Promise<MongoContactSubmission> {
    try {
      const result = await this.contactSubmissions.findOneAndUpdate(
        { id },
        { $set: { responded: true } },
        { returnDocument: 'after' }
      );

      if (!result) {
        throw new Error(`Contact submission with id ${id} not found`);
      }

      return result;
    } catch (error) {
      console.error('Error marking contact as responded:', error);
      throw error;
    }
  }

  // Webinar operations
  async createWebinar(webinarData: Omit<MongoWebinar, 'id' | '_id'>): Promise<MongoWebinar> {
    try {
      const webinar: MongoWebinar = {
        id: nanoid(),
        ...webinarData,
      };

      const validatedWebinar = mongoWebinarSchema.parse(webinar);
      
      await this.webinars.insertOne(validatedWebinar);
      return validatedWebinar;
    } catch (error) {
      console.error('Error creating webinar:', error);
      throw error;
    }
  }

  async getWebinar(id: string): Promise<MongoWebinar | undefined> {
    try {
      const webinar = await this.webinars.findOne({ id });
      return webinar || undefined;
    } catch (error) {
      console.error('Error getting webinar:', error);
      throw error;
    }
  }

  async getAllWebinars(): Promise<MongoWebinar[]> {
    try {
      const webinars = await this.webinars.find({}).sort({ date: 1 }).toArray();
      return webinars;
    } catch (error) {
      console.error('Error getting all webinars:', error);
      throw error;
    }
  }

  async updateWebinar(id: string, updates: Partial<MongoWebinar>): Promise<MongoWebinar> {
    try {
      const result = await this.webinars.findOneAndUpdate(
        { id },
        { 
          $set: { 
            ...updates, 
            updatedAt: new Date() 
          } 
        },
        { returnDocument: 'after' }
      );

      if (!result) {
        throw new Error(`Webinar with id ${id} not found`);
      }

      return result;
    } catch (error) {
      console.error('Error updating webinar:', error);
      throw error;
    }
  }

  async deleteWebinar(id: string): Promise<void> {
    try {
      const result = await this.webinars.deleteOne({ id });
      
      if (result.deletedCount === 0) {
        throw new Error(`Webinar with id ${id} not found`);
      }
    } catch (error) {
      console.error('Error deleting webinar:', error);
      throw error;
    }
  }

  // Webinar registration operations
  async registerForWebinar(registrationData: Omit<MongoWebinarRegistration, 'id' | '_id'>): Promise<MongoWebinarRegistration> {
    try {
      const registration: MongoWebinarRegistration = {
        id: nanoid(),
        ...registrationData,
      };

      const validatedRegistration = mongoWebinarRegistrationSchema.parse(registration);
      
      await this.webinarRegistrations.insertOne(validatedRegistration);
      return validatedRegistration;
    } catch (error) {
      console.error('Error registering for webinar:', error);
      throw error;
    }
  }

  async getWebinarRegistrations(webinarId: string): Promise<MongoWebinarRegistration[]> {
    try {
      const registrations = await this.webinarRegistrations.find({ webinarId }).sort({ registeredAt: -1 }).toArray();
      return registrations;
    } catch (error) {
      console.error('Error getting webinar registrations:', error);
      throw error;
    }
  }

  async getAllWebinarRegistrations(): Promise<MongoWebinarRegistration[]> {
    try {
      const registrations = await this.webinarRegistrations.find({}).sort({ registeredAt: -1 }).toArray();
      return registrations;
    } catch (error) {
      console.error('Error getting all webinar registrations:', error);
      throw error;
    }
  }

  async updateWebinarRegistration(id: string, updates: Partial<MongoWebinarRegistration>): Promise<MongoWebinarRegistration> {
    try {
      const result = await this.webinarRegistrations.findOneAndUpdate(
        { id },
        { $set: updates },
        { returnDocument: 'after' }
      );

      if (!result) {
        throw new Error(`Webinar registration with id ${id} not found`);
      }

      return result;
    } catch (error) {
      console.error('Error updating webinar registration:', error);
      throw error;
    }
  }
}