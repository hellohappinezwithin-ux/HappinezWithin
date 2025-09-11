import {
  users,
  forms,
  formResponses,
  webinars,
  webinarRegistrations,
  contactSubmissions,
  services,
  type User,
  type UpsertUser,
  type Form,
  type InsertForm,
  type FormResponse,
  type InsertFormResponse,
  type Webinar,
  type InsertWebinar,
  type WebinarRegistration,
  type InsertWebinarRegistration,
  type ContactSubmission,
  type InsertContactSubmission,
  type Service,
  type InsertService,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import type { UnifiedRegistrationData } from "./mongodb-storage";
import { nanoid } from "nanoid";

// Interface for storage operations
export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Form operations
  createForm(form: InsertForm): Promise<Form>;
  getForm(id: string): Promise<Form | undefined>;
  getFormByType(type: string): Promise<Form | undefined>;
  getAllForms(): Promise<Form[]>;
  updateForm(id: string, updates: Partial<InsertForm>): Promise<Form>;
  deleteForm(id: string): Promise<void>;
  
  // Form response operations
  submitFormResponse(response: InsertFormResponse): Promise<FormResponse>;
  getFormResponses(formId: string): Promise<FormResponse[]>;
  getAllFormResponses(): Promise<FormResponse[]>;
  
  // Webinar operations
  createWebinar(webinar: InsertWebinar): Promise<Webinar>;
  getWebinar(id: string): Promise<Webinar | undefined>;
  getAllWebinars(): Promise<Webinar[]>;
  updateWebinar(id: string, updates: Partial<InsertWebinar>): Promise<Webinar>;
  deleteWebinar(id: string): Promise<boolean>;
  
  // Webinar registration operations
  registerForWebinar(registration: InsertWebinarRegistration): Promise<WebinarRegistration>;
  getWebinarRegistrations(webinarId: string): Promise<WebinarRegistration[]>;
  getAllWebinarRegistrations(): Promise<WebinarRegistration[]>;
  updateRegistration(id: string, updates: Partial<InsertWebinarRegistration>): Promise<WebinarRegistration>;
  
  // Contact operations
  submitContact(contact: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  markContactResponded(id: string): Promise<ContactSubmission>;
  
  // User management
  getAllUsers(): Promise<User[]>;
  
  // Services operations
  createService(service: InsertService): Promise<Service>;
  getService(id: string): Promise<Service | undefined>;
  getAllServices(): Promise<Service[]>;
  updateService(id: string, updates: Partial<InsertService>): Promise<Service>;
  deleteService(id: string): Promise<boolean>;
  
  // MongoDB Unified Registration operations (legacy)
  createUnifiedRegistration(registration: UnifiedRegistrationData): Promise<any>;
  getUnifiedRegistration(id: string): Promise<any>;
  getAllUnifiedRegistrations(): Promise<any[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private forms: Map<string, Form> = new Map();
  private formResponses: Map<string, FormResponse> = new Map();
  private webinars: Map<string, Webinar> = new Map();
  private webinarRegistrations: Map<string, WebinarRegistration> = new Map();
  private contactSubmissions: Map<string, ContactSubmission> = new Map();

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Create default forms
    const personalConsultancyForm: Form = {
      id: "personal-consultancy-form",
      title: "Personal Consultancy Registration",
      description: "Book your personal consultation session with Tushar Mehta",
      type: "personal_consultancy",
      fields: [
        {
          id: "fullName",
          type: "text",
          label: "Full Name",
          required: true,
          placeholder: "Enter your full name"
        },
        {
          id: "email",
          type: "email",
          label: "Email Address",
          required: true,
          placeholder: "your@email.com"
        },
        {
          id: "phone",
          type: "tel",
          label: "Phone Number",
          required: true,
          placeholder: "+1 234 567 8900"
        },
        {
          id: "age",
          type: "select",
          label: "Age Group",
          required: true,
          options: [
            { value: "below-20", label: "Below 20" },
            { value: "21-35", label: "21-35" },
            { value: "36-50", label: "36-50" },
            { value: "51-above", label: "51 and above" }
          ]
        },
        {
          id: "gender",
          type: "radio",
          label: "Gender",
          required: true,
          options: [
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
            { value: "prefer-not-to-say", label: "Prefer not to say" }
          ]
        },
        {
          id: "occupation",
          type: "select",
          label: "Current Occupation",
          required: true,
          options: [
            { value: "student", label: "Student" },
            { value: "working-professional", label: "Working Professional" },
            { value: "homemaker", label: "Homemaker" },
            { value: "retired", label: "Retired" },
            { value: "business-owner", label: "Business Owner" },
            { value: "other", label: "Other" }
          ]
        },
        {
          id: "challenges",
          type: "checkbox",
          label: "What challenges are you currently facing? (Select all that apply)",
          required: true,
          options: [
            { value: "stress-anxiety", label: "Stress & Anxiety" },
            { value: "relationship-issues", label: "Relationship Issues" },
            { value: "career-confusion", label: "Career Confusion" },
            { value: "family-conflicts", label: "Family Conflicts" },
            { value: "emotional-healing", label: "Emotional Healing" },
            { value: "spiritual-growth", label: "Spiritual Growth" },
            { value: "academic-pressure", label: "Academic Pressure" },
            { value: "health-wellness", label: "Health & Wellness" }
          ]
        },
        {
          id: "urgency",
          type: "radio",
          label: "How urgent is your need for guidance?",
          required: true,
          options: [
            { value: "immediate", label: "Immediate (within 1 week)" },
            { value: "soon", label: "Soon (within 2-3 weeks)" },
            { value: "flexible", label: "Flexible (within a month)" }
          ]
        },
        {
          id: "previousExperience",
          type: "radio",
          label: "Have you attended any counseling or healing sessions before?",
          required: true,
          options: [
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" }
          ]
        },
        {
          id: "expectations",
          type: "textarea",
          label: "What are your expectations from this consultation?",
          required: true,
          placeholder: "Please describe what you hope to achieve..."
        },
        {
          id: "preferredTime",
          type: "select",
          label: "Preferred Time for Consultation",
          required: true,
          options: [
            { value: "morning", label: "Morning (9 AM - 12 PM)" },
            { value: "afternoon", label: "Afternoon (12 PM - 6 PM)" },
            { value: "evening", label: "Evening (6 PM - 9 PM)" }
          ]
        }
      ],
      isActive: true,
      createdBy: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const webinarRegistrationForm: Form = {
      id: "webinar-registration-form",
      title: "Free Webinar Registration",
      description: "Register for our transformational webinar sessions",
      type: "webinar_registration",
      fields: [
        {
          id: "fullName",
          type: "text",
          label: "Full Name",
          required: true,
          placeholder: "Enter your full name"
        },
        {
          id: "email",
          type: "email",
          label: "Email Address",
          required: true,
          placeholder: "your@email.com"
        },
        {
          id: "phone",
          type: "tel",
          label: "Phone Number",
          required: true,
          placeholder: "+1 234 567 8900"
        },
        {
          id: "city",
          type: "text",
          label: "City / Location",
          required: true,
          placeholder: "Your city"
        },
        {
          id: "ageGroup",
          type: "select",
          label: "Age Group",
          required: true,
          options: [
            { value: "below-20", label: "Below 20" },
            { value: "21-35", label: "21–35" },
            { value: "36-50", label: "36–50" },
            { value: "51-above", label: "51 and above" }
          ]
        },
        {
          id: "gender",
          type: "select",
          label: "Gender",
          required: true,
          options: [
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
            { value: "prefer-not-to-say", label: "Prefer not to say" }
          ]
        },
        {
          id: "hearAbout",
          type: "select",
          label: "How did you hear about this webinar?",
          required: true,
          options: [
            { value: "social-media", label: "Social Media" },
            { value: "word-of-mouth", label: "Word of Mouth" },
            { value: "website", label: "Happinez Within Website" },
            { value: "other", label: "Other" }
          ]
        },
        {
          id: "motivation",
          type: "select",
          label: "What motivates you to attend this webinar?",
          required: true,
          options: [
            { value: "healing-self-awareness", label: "Healing & Self-awareness" },
            { value: "relationships-parenting", label: "Relationships & Parenting" },
            { value: "stress-mental-wellness", label: "Stress & Mental Wellness" }
          ]
        },
        {
          id: "interest",
          type: "select",
          label: "Which area interests you the most right now?",
          required: true,
          options: [
            { value: "personal-growth", label: "Personal Growth" },
            { value: "relationships-parenting", label: "Relationships & Parenting" },
            { value: "stress-mental-balance", label: "Stress & Mental Balance" }
          ]
        },
        {
          id: "expectations",
          type: "checkbox",
          label: "What do you expect to gain from this webinar? (Check all that apply)",
          required: false,
          options: [
            { value: "clarity", label: "Clarity on challenges" },
            { value: "understanding", label: "Understanding Happinez Within approach" },
            { value: "practical-tips", label: "Practical tips" },
            { value: "guidance", label: "Guidance on future programs" }
          ]
        },
        {
          id: "previousWebinar",
          type: "checkbox",
          label: "I have attended self-development/healing webinars before",
          required: false,
          options: []
        },
        {
          id: "updates",
          type: "checkbox",
          label: "I would like to receive updates about future workshops and courses",
          required: false,
          options: []
        },
        {
          id: "consent",
          type: "checkbox",
          label: "I understand that the details I share are confidential and will be used only for professional purposes by Happinez Within",
          required: true,
          options: []
        }
      ],
      isActive: true,
      createdBy: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.forms.set(personalConsultancyForm.id, personalConsultancyForm);
    this.forms.set(webinarRegistrationForm.id, webinarRegistrationForm);

    // Create sample webinar
    const sampleWebinar: Webinar = {
      id: "sample-webinar-1",
      title: "Transform Your Life: Discover Inner Peace and Happiness",
      description: "Join Tushar Mehta for a transformational 90-minute session on finding inner peace, healing relationships, and discovering your true potential.",
      date: new Date("2025-09-01T19:00:00+05:30"), // 7:00 PM IST
      duration: 90,
      price: "Free",
      maxAttendees: 100,
      zoomLink: "https://zoom.us/j/sample123456",
      materials: [],
      isActive: true,
      createdBy: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.webinars.set(sampleWebinar.id, sampleWebinar);

    // Add sample form responses
    const sampleFormResponses = [
      {
        id: "response-001",
        formId: "personal-consultancy",
        userId: null,
        responses: {
          fullName: "Priya Sharma",
          email: "priya.sharma@email.com",
          phone: "+91 9876543210",
          city: "Mumbai",
          age: "32",
          occupation: "Software Engineer",
          challenges: "Feeling stuck in career and personal relationships. Experiencing anxiety and low self-confidence.",
          goals: "Want to find clarity about my life purpose and improve my emotional well-being",
          previousExperience: "No",
          heardAboutUs: "website",
          consent: true
        },
        submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        status: "submitted"
      },
      {
        id: "response-002", 
        formId: "stage3-healing-webinar",
        userId: null,
        responses: {
          fullName: "Rajesh Kumar",
          email: "rajesh.k@gmail.com",
          phone: "+91 8765432109",
          city: "Delhi",
          age: "28",
          occupation: "Marketing Manager",
          heardAboutUs: "social-media",
          motivation: "healing-self-awareness",
          interest: "personal-growth",
          expectations: ["clarity", "practical-tips", "guidance"],
          previousWebinar: false,
          updates: true,
          consent: true
        },
        submittedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        status: "submitted"
      },
      {
        id: "response-003",
        formId: "personal-consultancy", 
        userId: null,
        responses: {
          fullName: "Anita Desai",
          email: "anita.desai@yahoo.com",
          phone: "+91 7654321098",
          city: "Bangalore",
          age: "41",
          occupation: "HR Manager",
          challenges: "Struggling with work-life balance and parenting stress. Marriage facing difficulties.",
          goals: "Want to heal my relationship with my spouse and be a better parent to my teenagers",
          previousExperience: "Yes - attended similar workshops before",
          heardAboutUs: "referral",
          consent: true
        },
        submittedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        status: "submitted"
      },
      {
        id: "response-004",
        formId: "stage3-healing-webinar",
        userId: null,
        responses: {
          fullName: "Vikram Singh",
          email: "vikram.singh@outlook.com", 
          phone: "+91 6543210987",
          city: "Pune",
          age: "35",
          occupation: "Business Owner",
          heardAboutUs: "friend-family",
          motivation: "stress-mental-wellness",
          interest: "stress-mental-balance", 
          expectations: ["clarity", "understanding"],
          previousWebinar: true,
          updates: true,
          consent: true
        },
        submittedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        status: "submitted"
      }
    ];

    // Store sample form responses
    sampleFormResponses.forEach(response => {
      this.formResponses.set(response.id, response as any);
    });

    // Add sample webinar registrations
    const sampleWebinarRegistrations = [
      {
        id: "reg-001",
        webinarId: "sample-webinar-1",
        userId: null,
        attendeeName: "Meera Patel",
        attendeeEmail: "meera.patel@gmail.com", 
        attendeePhone: "+91 9988776655",
        registeredAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        attended: false,
        paymentStatus: "free"
      },
      {
        id: "reg-002", 
        webinarId: "sample-webinar-1",
        userId: null,
        attendeeName: "Suresh Gupta",
        attendeeEmail: "suresh.gupta@email.com",
        attendeePhone: "+91 8877665544",
        registeredAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        attended: true,
        paymentStatus: "free"
      }
    ];

    // Store sample webinar registrations
    sampleWebinarRegistrations.forEach(registration => {
      this.webinarRegistrations.set(registration.id, registration as any);
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const id = userData.id || this.generateId();
    const existingUser = this.users.get(id);
    
    const user: User = {
      id,
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      phone: userData.phone || null,
      gender: userData.gender || null,
      age: userData.age || null,
      location: userData.location || null,
      preferences: userData.preferences || {},
      isAdmin: userData.isAdmin || false,
      createdAt: existingUser?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    
    this.users.set(id, user);
    return user;
  }

  // Form operations
  async createForm(formData: InsertForm): Promise<Form> {
    const id = this.generateId();
    const form: Form = {
      id,
      type: formData.type,
      title: formData.title,
      description: formData.description || null,
      fields: formData.fields,
      isActive: formData.isActive || true,
      createdBy: formData.createdBy || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.forms.set(id, form);
    return form;
  }

  async getForm(id: string): Promise<Form | undefined> {
    return this.forms.get(id);
  }

  async getFormByType(type: string): Promise<Form | undefined> {
    return Array.from(this.forms.values()).find(form => form.type === type && form.isActive);
  }

  async getAllForms(): Promise<Form[]> {
    return Array.from(this.forms.values()).filter(form => form.isActive);
  }

  async updateForm(id: string, updates: Partial<InsertForm>): Promise<Form> {
    const existingForm = this.forms.get(id);
    if (!existingForm) throw new Error("Form not found");
    
    const updatedForm: Form = {
      ...existingForm,
      ...updates,
      updatedAt: new Date(),
    };
    
    this.forms.set(id, updatedForm);
    return updatedForm;
  }

  async deleteForm(id: string): Promise<void> {
    this.forms.delete(id);
  }

  // Form response operations
  async submitFormResponse(responseData: InsertFormResponse): Promise<FormResponse> {
    const id = this.generateId();
    const response: FormResponse = {
      id,
      formId: responseData.formId,
      userId: responseData.userId || null,
      responses: responseData.responses,
      submittedAt: new Date(),
    };
    this.formResponses.set(id, response);
    return response;
  }

  async getFormResponses(formId: string): Promise<FormResponse[]> {
    return Array.from(this.formResponses.values()).filter(response => response.formId === formId);
  }

  async getAllFormResponses(): Promise<FormResponse[]> {
    return Array.from(this.formResponses.values());
  }

  // Webinar operations
  async createWebinar(webinarData: InsertWebinar): Promise<Webinar> {
    const id = this.generateId();
    const webinar: Webinar = {
      id,
      title: webinarData.title,
      description: webinarData.description || null,
      date: webinarData.date,
      duration: webinarData.duration,
      price: webinarData.price || null,
      maxAttendees: webinarData.maxAttendees || null,
      zoomLink: webinarData.zoomLink || null,
      materials: webinarData.materials || null,
      isActive: webinarData.isActive !== false,
      createdBy: webinarData.createdBy || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.webinars.set(id, webinar);
    return webinar;
  }

  async getWebinar(id: string): Promise<Webinar | undefined> {
    return this.webinars.get(id);
  }

  async getAllWebinars(): Promise<Webinar[]> {
    return Array.from(this.webinars.values()).filter(webinar => webinar.isActive);
  }

  async updateWebinar(id: string, updates: Partial<InsertWebinar>): Promise<Webinar> {
    const existingWebinar = this.webinars.get(id);
    if (!existingWebinar) throw new Error("Webinar not found");
    
    const updatedWebinar: Webinar = {
      ...existingWebinar,
      ...updates,
      updatedAt: new Date(),
    };
    
    this.webinars.set(id, updatedWebinar);
    return updatedWebinar;
  }

  async deleteWebinar(id: string): Promise<boolean> {
    return this.webinars.delete(id);
  }

  // Webinar registration operations
  async registerForWebinar(registrationData: InsertWebinarRegistration): Promise<WebinarRegistration> {
    const id = this.generateId();
    const registration: WebinarRegistration = {
      id,
      webinarId: registrationData.webinarId,
      userId: registrationData.userId || null,
      email: registrationData.email,
      fullName: registrationData.fullName,
      phone: registrationData.phone || null,
      city: registrationData.city || null,
      attended: registrationData.attended || false,
      certificateIssued: registrationData.certificateIssued || false,
      registeredAt: new Date(),
    };
    this.webinarRegistrations.set(id, registration);
    return registration;
  }

  async getWebinarRegistrations(webinarId: string): Promise<WebinarRegistration[]> {
    return Array.from(this.webinarRegistrations.values()).filter(reg => reg.webinarId === webinarId);
  }

  async getAllWebinarRegistrations(): Promise<WebinarRegistration[]> {
    return Array.from(this.webinarRegistrations.values());
  }

  async updateRegistration(id: string, updates: Partial<InsertWebinarRegistration>): Promise<WebinarRegistration> {
    const existingRegistration = this.webinarRegistrations.get(id);
    if (!existingRegistration) throw new Error("Registration not found");
    
    const updatedRegistration: WebinarRegistration = {
      ...existingRegistration,
      ...updates,
    };
    
    this.webinarRegistrations.set(id, updatedRegistration);
    return updatedRegistration;
  }

  // Contact operations
  async submitContact(contactData: InsertContactSubmission): Promise<ContactSubmission> {
    const id = this.generateId();
    const contact: ContactSubmission = {
      id,
      name: contactData.name,
      email: contactData.email,
      phone: contactData.phone || null,
      message: contactData.message,
      responded: contactData.responded || false,
      submittedAt: new Date(),
    };
    this.contactSubmissions.set(id, contact);
    return contact;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  async markContactResponded(id: string): Promise<ContactSubmission> {
    const contact = this.contactSubmissions.get(id);
    if (!contact) throw new Error("Contact submission not found");
    
    const updatedContact: ContactSubmission = {
      ...contact,
      responded: true,
    };
    
    this.contactSubmissions.set(id, updatedContact);
    return updatedContact;
  }

  // User management operations
  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Services operations (stub implementations for MemStorage)
  async createService(serviceData: InsertService): Promise<Service> {
    const id = this.generateId();
    const service: Service = {
      id,
      title: serviceData.title,
      category: serviceData.category,
      description: serviceData.description,
      iconName: serviceData.iconName,
      features: serviceData.features,
      price: serviceData.price,
      duration: serviceData.duration,
      isActive: serviceData.isActive !== false,
      sortOrder: serviceData.sortOrder || 0,
      createdBy: serviceData.createdBy || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    // Note: MemStorage doesn't actually store services
    return service;
  }

  async getService(id: string): Promise<Service | undefined> {
    return undefined; // MemStorage stub
  }

  async getAllServices(): Promise<Service[]> {
    return []; // MemStorage stub
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service> {
    throw new Error("Service not found"); // MemStorage stub
  }

  async deleteService(id: string): Promise<boolean> {
    return false; // MemStorage stub
  }

  // MongoDB Unified Registration operations (legacy)
  async createUnifiedRegistration(registration: UnifiedRegistrationData): Promise<any> {
    // Legacy method - not used in current implementation
    return {};
  }

  async getUnifiedRegistration(id: string): Promise<any> {
    // Legacy method - not used in current implementation
    return null;
  }

  async getAllUnifiedRegistrations(): Promise<any[]> {
    // Legacy method - not used in current implementation
    return [];
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}

class DatabaseStorage implements IStorage {
  constructor() {
    this.initializeDefaultData();
  }

  private async initializeDefaultData() {
    try {
      // Check if we have any forms, if not, create default ones
      const existingForms = await this.getAllForms();
      if (existingForms.length === 0) {
        await this.createDefaultForms();
      }
      
      // Check if we have sample data
      const existingResponses = await this.getAllFormResponses();
      if (existingResponses.length === 0) {
        await this.createSampleData();
      }
    } catch (error) {
      console.log('Database initialization will happen on first access');
    }
  }

  private async createDefaultForms() {
    const defaultForms = [
      {
        id: 'consultancy-form',
        title: 'Personal Consultancy Booking',
        description: 'Book your personalized healing session',
        type: 'consultancy',
        fields: [
          { id: 'fullName', type: 'text', label: 'Full Name', required: true },
          { id: 'email', type: 'email', label: 'Email Address', required: true },
          { id: 'phone', type: 'tel', label: 'Phone Number', required: true },
          { id: 'city', type: 'text', label: 'City', required: true },
          { id: 'dateOfBirth', type: 'date', label: 'Date of Birth', required: true },
          { id: 'timeOfBirth', type: 'time', label: 'Time of Birth', required: false },
          { id: 'placeOfBirth', type: 'text', label: 'Place of Birth', required: true },
          { id: 'gender', type: 'select', label: 'Gender', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }, { value: 'other', label: 'Other' }], required: true },
          { id: 'preferredMode', type: 'select', label: 'Preferred Mode', options: [{ value: 'online', label: 'Online' }, { value: 'offline', label: 'Offline' }], required: true },
          { id: 'concernCategory', type: 'select', label: 'Concern Category', options: [{ value: 'health', label: 'Health' }, { value: 'relationships', label: 'Relationships' }, { value: 'career', label: 'Career' }, { value: 'spiritual', label: 'Spiritual' }, { value: 'other', label: 'Other' }], required: true },
          { id: 'concernDescription', type: 'textarea', label: 'Describe Your Concerns', required: true }
        ]
      },
      {
        id: 'webinar-form', 
        title: 'Webinar Registration',
        description: 'Register for our healing webinars',
        type: 'webinar',
        fields: [
          { id: 'fullName', type: 'text', label: 'Full Name', required: true },
          { id: 'email', type: 'email', label: 'Email Address', required: true },
          { id: 'phone', type: 'tel', label: 'Phone Number', required: true },
          { id: 'city', type: 'text', label: 'City', required: true },
          { id: 'hearAbout', type: 'select', label: 'How did you hear about us?', options: [{ value: 'social', label: 'Social Media' }, { value: 'friend', label: 'Friend' }, { value: 'google', label: 'Google' }, { value: 'youtube', label: 'YouTube' }, { value: 'other', label: 'Other' }], required: true },
          { id: 'motivation', type: 'textarea', label: 'What motivates you to join?', required: true },
          { id: 'areaOfInterest', type: 'select', label: 'Area of Interest', options: [{ value: 'chakra', label: 'Chakra Healing' }, { value: 'meditation', label: 'Meditation' }, { value: 'coaching', label: 'Life Coaching' }, { value: 'spiritual', label: 'Spiritual Growth' }], required: true },
          { id: 'attendedBefore', type: 'checkbox', label: 'Have you attended our events before?', required: false },
          { id: 'receiveUpdates', type: 'checkbox', label: 'I want to receive updates about future events', required: false }
        ]
      },
      {
        id: 'course-form',
        title: 'Course Interest Form', 
        description: 'Express your interest in our comprehensive courses',
        type: 'course',
        fields: [
          { id: 'fullName', type: 'text', label: 'Full Name', required: true },
          { id: 'email', type: 'email', label: 'Email Address', required: true },
          { id: 'phone', type: 'tel', label: 'Phone Number', required: true },
          { id: 'city', type: 'text', label: 'City', required: true },
          { id: 'dateOfBirth', type: 'date', label: 'Date of Birth', required: true },
          { id: 'challenges', type: 'textarea', label: 'Current Life Challenges', required: true },
          { id: 'courseMotivation', type: 'textarea', label: 'Why do you want to take this course?', required: true },
          { id: 'learningFormat', type: 'select', label: 'Preferred Learning Format', options: [{ value: 'online', label: 'Online' }, { value: 'offline', label: 'Offline' }, { value: 'hybrid', label: 'Hybrid' }], required: true },
          { id: 'coachingInterest', type: 'select', label: 'Interest in Personal Coaching', options: [{ value: 'very', label: 'Very Interested' }, { value: 'somewhat', label: 'Somewhat Interested' }, { value: 'not', label: 'Not Interested' }], required: true }
        ]
      }
    ];

    for (const formData of defaultForms) {
      try {
        await this.createForm(formData);
      } catch (error) {
        console.log(`Form ${formData.id} might already exist`);
      }
    }
  }

  private async createSampleData() {
    // Create sample webinars with images
    const sampleWebinars = [
      {
        id: 'chakra-healing-workshop',
        title: '7-Chakra Healing Workshop',
        description: 'Transform your energy centers and unlock your inner potential',
        date: new Date('2024-04-15T10:00:00Z'),
        duration: 180,
        price: '₹4,999',
        maxAttendees: 50,
        zoomLink: 'https://zoom.us/j/chakra-healing',
        imagePath: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        isActive: true
      },
      {
        id: 'inner-balance-meditation',
        title: 'Inner Balance Meditation',
        description: 'Find peace and harmony within yourself',
        date: new Date('2024-04-20T15:00:00Z'),
        duration: 90,
        price: '₹1,999',
        maxAttendees: 100,
        zoomLink: 'https://zoom.us/j/inner-balance',
        imagePath: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        isActive: true
      }
    ];

    for (const webinarData of sampleWebinars) {
      try {
        await this.createWebinar(webinarData);
      } catch (error) {
        console.log(`Webinar ${webinarData.id} might already exist`);
      }
    }

    // Create sample contacts
    const sampleContacts = [
      {
        id: 'contact-1',
        name: 'Sunita Mehta',
        email: 'sunita@example.com',
        message: 'I am interested in learning more about your chakra healing courses. Could you please provide more details about the curriculum and schedule?',
        responded: false
      },
      {
        id: 'contact-2', 
        name: 'Rohit Kumar',
        email: 'rohit@example.com',
        message: 'I attended your meditation workshop last month and found it very helpful. When is the next advanced session?',
        responded: true
      }
    ];

    for (const contactData of sampleContacts) {
      try {
        await this.submitContact(contactData);
      } catch (error) {
        console.log(`Contact ${contactData.id} might already exist`);
      }
    }
  }
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Form operations
  async createForm(formData: InsertForm): Promise<Form> {
    const [form] = await db.insert(forms).values(formData).returning();
    return form;
  }

  async getForm(id: string): Promise<Form | undefined> {
    const [form] = await db.select().from(forms).where(eq(forms.id, id));
    return form;
  }

  async getFormByType(type: string): Promise<Form | undefined> {
    const [form] = await db.select().from(forms).where(eq(forms.type, type));
    return form;
  }

  async getAllForms(): Promise<Form[]> {
    return await db.select().from(forms).orderBy(desc(forms.createdAt));
  }

  async updateForm(id: string, updates: Partial<InsertForm>): Promise<Form> {
    const [form] = await db
      .update(forms)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(forms.id, id))
      .returning();
    return form;
  }

  async deleteForm(id: string): Promise<void> {
    await db.delete(forms).where(eq(forms.id, id));
  }

  // Form response operations
  async submitFormResponse(responseData: InsertFormResponse): Promise<FormResponse> {
    const [response] = await db.insert(formResponses).values(responseData).returning();
    return response;
  }

  async getFormResponses(formId: string): Promise<FormResponse[]> {
    return await db
      .select()
      .from(formResponses)
      .where(eq(formResponses.formId, formId))
      .orderBy(desc(formResponses.submittedAt));
  }

  async getAllFormResponses(): Promise<FormResponse[]> {
    return await db.select().from(formResponses).orderBy(desc(formResponses.submittedAt));
  }

  // Webinar operations
  async createWebinar(webinarData: InsertWebinar): Promise<Webinar> {
    const [webinar] = await db.insert(webinars).values(webinarData).returning();
    return webinar;
  }

  async getWebinar(id: string): Promise<Webinar | undefined> {
    const [webinar] = await db.select().from(webinars).where(eq(webinars.id, id));
    return webinar;
  }

  async getAllWebinars(): Promise<Webinar[]> {
    return await db.select().from(webinars).orderBy(desc(webinars.date));
  }

  async updateWebinar(id: string, updates: Partial<InsertWebinar>): Promise<Webinar> {
    const [webinar] = await db
      .update(webinars)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(webinars.id, id))
      .returning();
    return webinar;
  }

  async deleteWebinar(id: string): Promise<boolean> {
    const result = await db.delete(webinars).where(eq(webinars.id, id));
    return result.rowCount > 0;
  }

  // Webinar registration operations
  async registerForWebinar(registrationData: InsertWebinarRegistration): Promise<WebinarRegistration> {
    const [registration] = await db.insert(webinarRegistrations).values(registrationData).returning();
    return registration;
  }

  async getWebinarRegistrations(webinarId: string): Promise<WebinarRegistration[]> {
    return await db
      .select()
      .from(webinarRegistrations)
      .where(eq(webinarRegistrations.webinarId, webinarId))
      .orderBy(desc(webinarRegistrations.registeredAt));
  }

  async getAllWebinarRegistrations(): Promise<WebinarRegistration[]> {
    return await db.select().from(webinarRegistrations).orderBy(desc(webinarRegistrations.registeredAt));
  }

  async updateRegistration(id: string, updates: Partial<InsertWebinarRegistration>): Promise<WebinarRegistration> {
    const [registration] = await db
      .update(webinarRegistrations)
      .set(updates)
      .where(eq(webinarRegistrations.id, id))
      .returning();
    return registration;
  }

  // Contact operations
  async submitContact(contactData: InsertContactSubmission): Promise<ContactSubmission> {
    const [contact] = await db.insert(contactSubmissions).values(contactData).returning();
    return contact;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.submittedAt));
  }

  async markContactResponded(id: string): Promise<ContactSubmission> {
    const [contact] = await db
      .update(contactSubmissions)
      .set({ responded: true })
      .where(eq(contactSubmissions.id, id))
      .returning();
    return contact;
  }

  // Services operations
  async createService(serviceData: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(serviceData).returning();
    return service;
  }

  async getService(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async getAllServices(): Promise<Service[]> {
    return await db.select().from(services).where(eq(services.isActive, true)).orderBy(services.sortOrder, services.createdAt);
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service> {
    // Remove timestamp fields that could cause issues
    const cleanUpdates = { ...updates };
    delete cleanUpdates.createdAt;
    delete cleanUpdates.updatedAt;
    delete cleanUpdates.id;
    delete cleanUpdates.createdBy;
    
    const [service] = await db
      .update(services)
      .set({ 
        ...cleanUpdates, 
        updatedAt: new Date()
      })
      .where(eq(services.id, id))
      .returning();
    return service;
  }

  async deleteService(id: string): Promise<boolean> {
    const result = await db.delete(services).where(eq(services.id, id));
    return result.rowCount > 0;
  }

  // Legacy unified registration operations (now using PostgreSQL form responses)
  async createUnifiedRegistration(registration: UnifiedRegistrationData): Promise<FormResponse> {
    // Map registration types to correct form IDs that exist in database
    let formId: string;
    switch (registration.type) {
      case 'consultancy':
        formId = 'personal-consultancy-form';
        break;
      case 'webinar':
        formId = 'stage1-introductory-webinar'; // Default to stage 1 webinar
        break;
      default:
        formId = 'personal-consultancy-form'; // Fallback
    }

    // Convert unified registration to form response format
    const formResponse: InsertFormResponse = {
      formId: formId,
      userId: undefined,
      responses: {
        ...registration,
        registrationType: registration.type
      }
    };
    return await this.submitFormResponse(formResponse);
  }

  async getUnifiedRegistration(id: string): Promise<FormResponse | undefined> {
    const [response] = await db.select().from(formResponses).where(eq(formResponses.id, id));
    return response;
  }

  async getAllUnifiedRegistrations(): Promise<FormResponse[]> {
    return await this.getAllFormResponses();
  }
}

export const storage = new DatabaseStorage();
