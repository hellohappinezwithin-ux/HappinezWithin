import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { sendEmail, generateWebinarWelcomeEmail, generatePersonalizedConsultancyEmail } from "./sendgrid-service";
import {
  insertFormSchema,
  insertFormResponseSchema,
  insertWebinarSchema,
  insertWebinarRegistrationSchema,
  insertContactSubmissionSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Form routes
  app.get('/api/forms', async (req, res) => {
    try {
      const forms = await storage.getAllForms();
      res.json(forms);
    } catch (error) {
      console.error("Error fetching forms:", error);
      res.status(500).json({ message: "Failed to fetch forms" });
    }
  });

  app.get('/api/forms/type/:type', async (req, res) => {
    try {
      const { type } = req.params;
      const form = await storage.getFormByType(type);
      if (!form) {
        return res.status(404).json({ message: "Form not found" });
      }
      res.json(form);
    } catch (error) {
      console.error("Error fetching form:", error);
      res.status(500).json({ message: "Failed to fetch form" });
    }
  });

  app.get('/api/forms/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const form = await storage.getForm(id);
      if (!form) {
        return res.status(404).json({ message: "Form not found" });
      }
      res.json(form);
    } catch (error) {
      console.error("Error fetching form:", error);
      res.status(500).json({ message: "Failed to fetch form" });
    }
  });

  app.post('/api/forms', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const validatedData = insertFormSchema.parse({
        ...req.body,
        createdBy: userId,
      });
      
      const form = await storage.createForm(validatedData);
      res.status(201).json(form);
    } catch (error) {
      console.error("Error creating form:", error);
      res.status(400).json({ message: "Failed to create form" });
    }
  });

  app.put('/api/forms/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const updates = req.body;
      
      const form = await storage.updateForm(id, updates);
      res.json(form);
    } catch (error) {
      console.error("Error updating form:", error);
      res.status(400).json({ message: "Failed to update form" });
    }
  });

  // Form response routes
  app.post('/api/forms/:id/responses', async (req, res) => {
    try {
      const { id: formId } = req.params;
      const { responses } = req.body;
      
      const validatedData = insertFormResponseSchema.parse({
        formId,
        responses,
        userId: null, // Allow anonymous submissions
      });
      
      const response = await storage.submitFormResponse(validatedData);
      res.status(201).json(response);
    } catch (error) {
      console.error("Error submitting form response:", error);
      res.status(400).json({ message: "Failed to submit form response" });
    }
  });

  app.get('/api/forms/:id/responses', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id: formId } = req.params;
      const responses = await storage.getFormResponses(formId);
      res.json(responses);
    } catch (error) {
      console.error("Error fetching form responses:", error);
      res.status(500).json({ message: "Failed to fetch form responses" });
    }
  });

  app.get('/api/responses', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const responses = await storage.getAllFormResponses();
      res.json(responses);
    } catch (error) {
      console.error("Error fetching all form responses:", error);
      res.status(500).json({ message: "Failed to fetch form responses" });
    }
  });

  // Webinar routes
  app.get('/api/webinars', async (req, res) => {
    try {
      const webinars = await storage.getAllWebinars();
      res.json(webinars);
    } catch (error) {
      console.error("Error fetching webinars:", error);
      res.status(500).json({ message: "Failed to fetch webinars" });
    }
  });

  app.get('/api/webinars/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const webinar = await storage.getWebinar(id);
      if (!webinar) {
        return res.status(404).json({ message: "Webinar not found" });
      }
      res.json(webinar);
    } catch (error) {
      console.error("Error fetching webinar:", error);
      res.status(500).json({ message: "Failed to fetch webinar" });
    }
  });

  app.post('/api/webinars', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const validatedData = insertWebinarSchema.parse({
        ...req.body,
        createdBy: userId,
      });
      
      const webinar = await storage.createWebinar(validatedData);
      res.status(201).json(webinar);
    } catch (error) {
      console.error("Error creating webinar:", error);
      res.status(400).json({ message: "Failed to create webinar" });
    }
  });

  app.put('/api/webinars/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const updates = req.body;
      
      const webinar = await storage.updateWebinar(id, updates);
      res.json(webinar);
    } catch (error) {
      console.error("Error updating webinar:", error);
      res.status(400).json({ message: "Failed to update webinar" });
    }
  });

  // Webinar registration routes
  app.post('/api/webinars/:id/register', async (req, res) => {
    try {
      const { id: webinarId } = req.params;
      const registrationData = req.body;
      
      const validatedData = insertWebinarRegistrationSchema.parse({
        ...registrationData,
        webinarId,
      });
      
      const registration = await storage.registerForWebinar(validatedData);
      res.status(201).json(registration);
    } catch (error) {
      console.error("Error registering for webinar:", error);
      res.status(400).json({ message: "Failed to register for webinar" });
    }
  });

  app.get('/api/webinars/:id/registrations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id: webinarId } = req.params;
      const registrations = await storage.getWebinarRegistrations(webinarId);
      res.json(registrations);
    } catch (error) {
      console.error("Error fetching webinar registrations:", error);
      res.status(500).json({ message: "Failed to fetch registrations" });
    }
  });

  app.get('/api/registrations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const registrations = await storage.getAllWebinarRegistrations();
      res.json(registrations);
    } catch (error) {
      console.error("Error fetching all registrations:", error);
      res.status(500).json({ message: "Failed to fetch registrations" });
    }
  });

  // Contact routes
  app.post('/api/contact', async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const contact = await storage.submitContact(validatedData);
      res.status(201).json(contact);
    } catch (error) {
      console.error("Error submitting contact:", error);
      res.status(400).json({ message: "Failed to submit contact" });
    }
  });

  app.get('/api/contact', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const contacts = await storage.getAllContactSubmissions();
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  app.patch('/api/contact/:id/responded', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const contact = await storage.markContactResponded(id);
      res.json(contact);
    } catch (error) {
      console.error("Error marking contact as responded:", error);
      res.status(400).json({ message: "Failed to update contact" });
    }
  });

  // Unified Registration routes
  app.post('/api/unified-registration', async (req, res) => {
    try {
      const registrationData = req.body;
      console.log('Full request body:', JSON.stringify(registrationData, null, 2));
      
      const { registrationType, userData } = registrationData;
      console.log('Extracted registrationType:', registrationType);
      console.log('Extracted userData:', JSON.stringify(userData, null, 2));
      console.log('userData.email specifically:', userData?.email);

      // Generate a unique registration ID
      const registrationId = `reg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Create unified registration object
      const unifiedRegistration = {
        id: registrationId,
        type: registrationType,
        ...userData,
        status: registrationType === 'webinar' ? 'registered' : 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      console.log('Created unifiedRegistration:', JSON.stringify(unifiedRegistration, null, 2));

      try {
        // Try to store in MongoDB first
        const mongoRegistration = await storage.createUnifiedRegistration(unifiedRegistration);
        console.log(`New ${registrationType} registration saved to MongoDB:`, mongoRegistration.id);
        
        // Send personalized emails based on registration type
        if (registrationType === 'webinar') {
          try {
            console.log('Preparing to send email to:', userData.email);
            const emailContent = generateWebinarWelcomeEmail(userData.fullName, userData.email);
            const emailResult = await sendEmail({
              to: userData.email,
              from: 'hello@replit.app', // Temporary verified sender - replace with your verified domain
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            console.log('Email sending result:', emailResult, 'for:', userData.email);
          } catch (emailError) {
            console.error('Failed to send welcome email:', emailError);
          }
        } else if (registrationType === 'consultancy') {
          try {
            const emailContent = generatePersonalizedConsultancyEmail(
              userData.fullName, 
              userData.email, 
              userData.concernCategory || 'self-growth'
            );
            await sendEmail({
              to: userData.email,
              from: 'hello@replit.app', // Temporary verified sender - replace with your verified domain
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            console.log('Personalized consultancy email sent successfully to:', userData.email);
          } catch (emailError) {
            console.error('Failed to send consultancy email:', emailError);
          }
        }
        
        res.status(201).json({ 
          id: registrationId,
          type: registrationType,
          status: unifiedRegistration.status,
          message: "Registration successful"
        });
      } catch (mongoError) {
        console.error("MongoDB storage failed, falling back to logging:", mongoError);
        
        // Fallback: Log the registration
        console.log(`New ${registrationType} registration (logged):`, unifiedRegistration);
        
        // Still try to send personalized emails even if MongoDB fails
        if (registrationType === 'webinar') {
          try {
            console.log('FALLBACK: Preparing to send email to:', userData.email);
            console.log('FALLBACK: Full userData object:', JSON.stringify(userData, null, 2));
            const emailContent = generateWebinarWelcomeEmail(userData.fullName, userData.email);
            const emailResult = await sendEmail({
              to: userData.email,
              from: 'hello@replit.app', // Temporary verified sender - replace with your verified domain
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            console.log('FALLBACK: Email sending result:', emailResult, 'for:', userData.email);
          } catch (emailError) {
            console.error('FALLBACK: Failed to send welcome email:', emailError);
          }
        } else if (registrationType === 'consultancy') {
          try {
            const emailContent = generatePersonalizedConsultancyEmail(
              userData.fullName, 
              userData.email, 
              userData.concernCategory || 'self-growth'
            );
            const emailResult = await sendEmail({
              to: userData.email,
              from: 'hello@replit.app', // Temporary verified sender - replace with your verified domain
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            console.log('FALLBACK: Personalized consultancy email sent successfully to:', userData.email);
          } catch (emailError) {
            console.error('FALLBACK: Failed to send consultancy email:', emailError);
          }
        }
        
        res.status(201).json({ 
          id: registrationId,
          type: registrationType,
          status: unifiedRegistration.status,
          message: "Registration successful (fallback mode)"
        });
      }
      
    } catch (error) {
      console.error("Error processing unified registration:", error);
      res.status(400).json({ message: "Failed to process registration" });
    }
  });

  // Get all unified registrations (admin endpoint)
  app.get('/api/unified-registrations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      try {
        const registrations = await storage.getAllUnifiedRegistrations();
        res.json(registrations);
      } catch (mongoError) {
        console.error("MongoDB query failed:", mongoError);
        res.status(503).json({ message: "Database temporarily unavailable" });
      }
    } catch (error) {
      console.error("Error fetching unified registrations:", error);
      res.status(500).json({ message: "Failed to fetch registrations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
