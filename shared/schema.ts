import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Form field types
interface FormFieldOption {
  value: string;
  label: string;
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: FormFieldOption[];
  description?: string;
}

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  phone: varchar("phone"),
  gender: varchar("gender"), // Male, Female, Prefer not to say
  age: integer("age"),
  location: varchar("location"),
  interests: text("interests"), // Comma-separated or JSON
  notes: text("notes"),
  isAdmin: boolean("is_admin").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Forms table for dynamic form creation
export const forms = pgTable("forms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  type: varchar("type").notNull(), // 'personal_consultancy', 'webinar_registration', 'course_interest'
  fields: jsonb("fields").notNull(), // Array of form field definitions
  isActive: boolean("is_active").default(true),
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Form responses table
export const formResponses = pgTable("form_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  formId: varchar("form_id").references(() => forms.id).notNull(),
  userId: varchar("user_id").references(() => users.id),
  responses: jsonb("responses").notNull(), // User's form responses
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// Webinars/Events table
export const webinars = pgTable("webinars", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  shortDescription: varchar("short_description"),
  description: text("description"),
  category: varchar("category"), // Workshop, Webinar, Retreat, etc.
  date: timestamp("date").notNull(),
  duration: integer("duration").notNull(), // Duration in minutes
  location: varchar("location"), // For offline events
  seatsAvailable: integer("seats_available"),
  price: varchar("price"), // Can be "Free" or amount like "₹1,500"
  maxAttendees: integer("max_attendees"),
  zoomLink: varchar("zoom_link"), // For online events
  imagePath: varchar("image_path"), // Stored image path
  ctaButtonText: varchar("cta_button_text").default("Register Now"),
  isFeatured: boolean("is_featured").default(false),
  isOnline: boolean("is_online").default(true),
  materials: jsonb("materials"), // Array of file paths/URLs
  isActive: boolean("is_active").default(true),
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Registrations table (matches requirement)
export const registrations = pgTable("registrations", {
  id: varchar("registration_id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  eventId: varchar("event_id").references(() => webinars.id).notNull(),
  paymentId: varchar("payment_id"),
  status: varchar("status").default("pending"), // pending, confirmed, cancelled
  email: varchar("email").notNull(),
  fullName: varchar("full_name").notNull(),
  phone: varchar("phone"),
  notes: text("notes"),
  attended: boolean("attended").default(false),
  certificateIssued: boolean("certificate_issued").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Keep webinar_registrations for backwards compatibility
export const webinarRegistrations = pgTable("webinar_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  webinarId: varchar("webinar_id").references(() => webinars.id).notNull(),
  userId: varchar("user_id").references(() => users.id),
  email: varchar("email").notNull(),
  fullName: varchar("full_name").notNull(),
  phone: varchar("phone"),
  city: varchar("city"),
  attended: boolean("attended").default(false),
  certificateIssued: boolean("certificate_issued").default(false),
  registeredAt: timestamp("registered_at").defaultNow(),
});

// Contact submissions table (matches requirement)
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("contact_id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone"), // Added missing phone field
  message: text("message").notNull(),
  responded: boolean("responded").default(false),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// Payments table (completely missing - adding now)
export const payments = pgTable("payments", {
  id: varchar("payment_id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  eventId: varchar("event_id").references(() => webinars.id),
  amount: integer("amount").notNull(), // Amount in smallest currency unit (paisa)
  status: varchar("status").notNull(), // success, pending, failed
  razorpayOrderId: varchar("razorpay_order_id"),
  razorpayPaymentId: varchar("razorpay_payment_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Website Data Management tables (completely missing)
export const certificates = pgTable("certificates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  imagePath: varchar("image_path").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientName: varchar("client_name").notNull(),
  clientImage: varchar("client_image"),
  testimonial: text("testimonial").notNull(),
  rating: integer("rating"), // 1-5 stars
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const books = pgTable("books", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  author: varchar("author").notNull(),
  description: text("description"),
  imagePath: varchar("image_path"),
  amazonLink: varchar("amazon_link"),
  price: varchar("price"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const workshops = pgTable("workshops", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  imagePath: varchar("image_path"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Services table for admin management
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  category: varchar("category").notNull(), // Analysis, Healing, Coaching, etc.
  description: text("description").notNull(),
  iconName: varchar("icon_name").notNull(), // Lucide icon name like "BarChart3", "Heart"
  features: jsonb("features").notNull(), // Array of feature strings
  price: varchar("price").notNull(), // e.g., "₹2999" or "Contact for pricing"
  duration: varchar("duration").notNull(), // e.g., "2-3 hours consultation"
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0), // For ordering services
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Type definitions
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type InsertForm = typeof forms.$inferInsert;
export type Form = typeof forms.$inferSelect;

export type InsertFormResponse = typeof formResponses.$inferInsert;
export type FormResponse = typeof formResponses.$inferSelect;

export type InsertWebinar = typeof webinars.$inferInsert;
export type Webinar = typeof webinars.$inferSelect;

export type InsertRegistration = typeof registrations.$inferInsert;
export type Registration = typeof registrations.$inferSelect;

export type InsertWebinarRegistration = typeof webinarRegistrations.$inferInsert;
export type WebinarRegistration = typeof webinarRegistrations.$inferSelect;

export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

export type InsertPayment = typeof payments.$inferInsert;
export type Payment = typeof payments.$inferSelect;

export type InsertCertificate = typeof certificates.$inferInsert;
export type Certificate = typeof certificates.$inferSelect;

export type InsertTestimonial = typeof testimonials.$inferInsert;
export type Testimonial = typeof testimonials.$inferSelect;

export type InsertBook = typeof books.$inferInsert;
export type Book = typeof books.$inferSelect;

export type InsertWorkshop = typeof workshops.$inferInsert;
export type Workshop = typeof workshops.$inferSelect;

export type InsertService = typeof services.$inferInsert;
export type Service = typeof services.$inferSelect;

// Form validation schemas
export const insertFormSchema = createInsertSchema(forms).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertFormResponseSchema = createInsertSchema(formResponses).omit({
  id: true,
  submittedAt: true,
});

export const insertWebinarSchema = createInsertSchema(webinars).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRegistrationSchema = createInsertSchema(registrations).omit({
  id: true,
  createdAt: true,
});

export const insertWebinarRegistrationSchema = createInsertSchema(webinarRegistrations).omit({
  id: true,
  registeredAt: true,
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  submittedAt: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export const insertCertificateSchema = createInsertSchema(certificates).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertBookSchema = createInsertSchema(books).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertWorkshopSchema = createInsertSchema(workshops).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
