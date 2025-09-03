import { z } from "zod";

// MongoDB Document Interfaces
export interface MongoUser {
  _id?: string;
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  isAdmin?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface MongoFormResponse {
  _id?: string;
  id: string;
  type: 'consultancy' | 'webinar' | 'course';
  formData: Record<string, any>;
  userId?: string;
  status: 'pending' | 'registered' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface MongoContactSubmission {
  _id?: string;
  id: string;
  name: string;
  email: string;
  message: string;
  responded: boolean;
  submittedAt: Date;
}

export interface MongoWebinar {
  _id?: string;
  id: string;
  title: string;
  description?: string;
  date: Date;
  duration: number; // Duration in minutes
  price?: string; // Can be "Free" or amount like "₹1,500"
  maxAttendees?: number;
  zoomLink?: string;
  materials?: string[]; // Array of file paths/URLs
  isActive: boolean;
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MongoWebinarRegistration {
  _id?: string;
  id: string;
  webinarId: string;
  userId?: string;
  email: string;
  fullName: string;
  phone?: string;
  city?: string;
  attended: boolean;
  certificateIssued: boolean;
  registeredAt: Date;
}

export interface MongoSession {
  _id?: string;
  sid: string;
  sess: Record<string, any>;
  expire: Date;
}

// Validation Schemas
export const mongoUserSchema = z.object({
  id: z.string(),
  email: z.string().email().optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  profileImageUrl: z.string().optional(),
  isAdmin: z.boolean().optional().default(false),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
});

export const mongoFormResponseSchema = z.object({
  id: z.string(),
  type: z.enum(['consultancy', 'webinar', 'course']),
  formData: z.record(z.any()),
  userId: z.string().optional(),
  status: z.enum(['pending', 'registered', 'completed', 'cancelled']).default('pending'),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
});

export const mongoContactSubmissionSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
  responded: z.boolean().default(false),
  submittedAt: z.date().default(() => new Date()),
});

export const mongoWebinarSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().optional(),
  date: z.date(),
  duration: z.number().positive(),
  price: z.string().optional(),
  maxAttendees: z.number().positive().optional(),
  zoomLink: z.string().optional(),
  materials: z.array(z.string()).optional(),
  isActive: z.boolean().default(true),
  createdBy: z.string().optional(),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
});

export const mongoWebinarRegistrationSchema = z.object({
  id: z.string(),
  webinarId: z.string(),
  userId: z.string().optional(),
  email: z.string().email(),
  fullName: z.string().min(1),
  phone: z.string().optional(),
  city: z.string().optional(),
  attended: z.boolean().default(false),
  certificateIssued: z.boolean().default(false),
  registeredAt: z.date().default(() => new Date()),
});

export const mongoSessionSchema = z.object({
  sid: z.string(),
  sess: z.record(z.any()),
  expire: z.date(),
});

// Collection Names
export const COLLECTIONS = {
  USERS: 'users',
  FORM_RESPONSES: 'form_responses',
  CONTACT_SUBMISSIONS: 'contact_submissions',
  WEBINARS: 'webinars',
  WEBINAR_REGISTRATIONS: 'webinar_registrations',
  SESSIONS: 'sessions',
} as const;