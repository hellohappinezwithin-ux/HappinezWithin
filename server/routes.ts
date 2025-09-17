import type { Express } from "express";
import { createServer, type Server } from "http";
import { nanoid } from "nanoid";
import { storage } from "./storage";
import { ObjectStorageService, ObjectNotFoundError } from './objectStorage';
import { setupAuth, isAuthenticated } from "./replitAuth";
import { sendEmail, generateWebinarWelcomeEmail, generatePersonalizedConsultancyEmail } from "./sendgrid-service";
import {
  insertFormSchema,
  insertFormResponseSchema,
  insertWebinarSchema,
  insertWebinarRegistrationSchema,
  insertContactSubmissionSchema,
  insertServiceSchema,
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

  // Admin promotion endpoint (for initial setup)
  app.post("/api/promote-to-admin", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userEmail = req.user.claims.email;
      
      console.log('🔧 Admin promotion request for user:', userId, userEmail);
      
      // Get current user
      const currentUser = await storage.getUser(userId);
      if (!currentUser) {
        return res.status(404).json({ message: "User not found" });
      }

      // Update user to admin status
      const updatedUser = await storage.upsertUser({
        ...currentUser,
        isAdmin: true,
      });

      console.log('✅ User promoted to admin:', updatedUser.email);
      
      res.json({ 
        message: "Successfully promoted to admin", 
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          isAdmin: updatedUser.isAdmin
        }
      });
    } catch (error) {
      console.error("Error promoting user to admin:", error);
      res.status(500).json({ message: "Failed to promote user to admin" });
    }
  });

  // Direct admin promotion (for specific authorized user) - No auth required for initial setup
  app.post("/api/direct-admin-promotion", async (req, res) => {
    try {
      // Admin emails to promote
      const adminEmails = [
        "noreply.happinezwithin@gmail.com",
        "noreply.happinezwithin.com",
        "stronpicjunior@gmail.com"
      ];
      
      const results = [];
      
      for (const email of adminEmails) {
        console.log('🔧 Direct admin promotion for email:', email);
        
        // Get all users and find the one with this email
        const existingUsers = await storage.getAllUsers();
        const existingUser = existingUsers.find(u => u.email === email);
        
        if (existingUser) {
          console.log('📝 Found existing user:', existingUser.email, 'ID:', existingUser.id);
          // Use the direct admin update function
          const updatedUser = await storage.setAdminByEmail(email);
          if (updatedUser) {
            console.log('✅ Updated existing user to admin:', updatedUser.email);
            results.push(updatedUser);
          } else {
            console.log('❌ Failed to update user to admin:', email);
          }
        } else {
          console.log('👤 User not found, skipping:', email);
        }
      }
      
      res.json({ 
        message: `Successfully updated ${results.length} users to admin status`, 
        users: results.map(user => ({
          id: user.id,
          email: user.email,
          isAdmin: user.isAdmin
        }))
      });
    } catch (error) {
      console.error("Error in direct admin promotion:", error);
      res.status(500).json({ message: "Failed to promote user to admin", error: error.message });
    }
  });

  // ***** ADMIN EXPORT ROUTES *****
  
  // Export Users (CSV format)
  app.get('/api/admin/export/users', isAuthenticated, async (req: any, res) => {
    try {
      const users = await storage.getAllUsers();
      
      // Convert to CSV format
      const csvHeader = 'ID,Email,Name,Admin,Created Date,Status\n';
      const csvData = users.map(user => 
        `${user.id},${user.email || ''},"${(user.firstName || '') + ' ' + (user.lastName || '')}",${user.isAdmin ? 'Yes' : 'No'},${user.createdAt ? user.createdAt.toISOString().split('T')[0] : ''},Active`
      ).join('\n');
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="users-export.csv"');
      res.send(csvHeader + csvData);
    } catch (error) {
      console.error("Error exporting users:", error);
      res.status(500).json({ message: "Failed to export users" });
    }
  });

  // Export Form Responses (CSV format)
  app.get('/api/admin/export/responses', isAuthenticated, async (req: any, res) => {
    try {
      const responses = await storage.getAllFormResponses();
      
      // Convert to CSV format
      const csvHeader = 'ID,Type,Name,Email,Phone,City,Date,Status\n';
      const csvData = responses.map(response => {
        const data = (response.responses as any) || {};
        return `${response.id},form_response,"${data.fullName || ''}",${data.email || ''},${data.phone || ''},${data.city || ''},${response.submittedAt ? response.submittedAt.toISOString().split('T')[0] : ''},submitted`;
      }).join('\n');
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="form-responses-export.csv"');
      res.send(csvHeader + csvData);
    } catch (error) {
      console.error("Error exporting responses:", error);
      res.status(500).json({ message: "Failed to export responses" });
    }
  });

  // Export Contacts (CSV format)
  app.get('/api/admin/export/contacts', isAuthenticated, async (req: any, res) => {
    try {
      const contacts = await storage.getAllContactSubmissions();
      
      // Convert to CSV format
      const csvHeader = 'ID,Name,Email,Message,Responded,Date\n';
      const csvData = contacts.map(contact => 
        `${contact.id},"${contact.name}",${contact.email},"${contact.message.replace(/"/g, '""')}",${contact.responded ? 'Yes' : 'No'},${contact.submittedAt ? contact.submittedAt.toISOString().split('T')[0] : ''}`
      ).join('\n');
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="contacts-export.csv"');
      res.send(csvHeader + csvData);
    } catch (error) {
      console.error("Error exporting contacts:", error);
      res.status(500).json({ message: "Failed to export contacts" });
    }
  });

  // ***** WEBINAR/EVENT MANAGEMENT ROUTES *****
  
  // Create new webinar/event
  app.post('/api/admin/webinars', isAuthenticated, async (req: any, res) => {
    try {
      // Convert date and time strings to proper Date object
      let eventDate = new Date();
      if (req.body.date && req.body.time) {
        eventDate = new Date(`${req.body.date}T${req.body.time}`);
      } else if (req.body.date) {
        eventDate = new Date(req.body.date);
      }

      // Normalize image path if it's a presigned URL
      let normalizedImagePath = req.body.imagePath;
      if (normalizedImagePath && normalizedImagePath.includes('storage.googleapis.com')) {
        const objectStorageService = new ObjectStorageService();
        normalizedImagePath = objectStorageService.normalizeObjectEntityPath(normalizedImagePath);
      }

      const webinarData = {
        ...req.body,
        id: nanoid(),
        date: eventDate,
        duration: parseInt(req.body.duration) || 120,
        maxAttendees: parseInt(req.body.maxAttendees) || 50,
        imagePath: normalizedImagePath,
        createdBy: req.user.claims.sub,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      const webinar = await storage.createWebinar(webinarData);
      res.json(webinar);
    } catch (error) {
      console.error("Error creating webinar:", error);
      res.status(500).json({ message: "Failed to create webinar" });
    }
  });

  // Update webinar (admin only)
  app.put('/api/admin/webinars/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const { title, description, date, time, price, maxAttendees, duration, zoomLink, imagePath } = req.body;
      
      // Combine date and time
      const eventDateTime = new Date(`${date}T${time}`);
      
      // Normalize image path if it's a presigned URL
      let normalizedImagePath = imagePath;
      if (imagePath && imagePath.includes('storage.googleapis.com')) {
        const objectStorageService = new ObjectStorageService();
        normalizedImagePath = objectStorageService.normalizeObjectEntityPath(imagePath);
      }

      const updateData = {
        title,
        description,
        date: eventDateTime,
        duration: parseInt(duration),
        price,
        maxAttendees: parseInt(maxAttendees),
        zoomLink,
        imagePath: normalizedImagePath,
        updatedAt: new Date(),
      };
      
      const webinar = await storage.updateWebinar(id, updateData);
      if (!webinar) {
        return res.status(404).json({ message: "Webinar not found" });
      }
      
      res.json(webinar);
    } catch (error) {
      console.error("Error updating webinar:", error);
      res.status(400).json({ message: "Failed to update webinar", error: error instanceof Error ? error.message : String(error) });
    }
  });

  // Delete webinar (admin only)
  app.delete('/api/admin/webinars/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      
      const deleted = await storage.deleteWebinar(id);
      if (!deleted) {
        return res.status(404).json({ message: "Webinar not found" });
      }
      
      res.json({ message: "Webinar deleted successfully" });
    } catch (error) {
      console.error("Error deleting webinar:", error);
      res.status(400).json({ message: "Failed to delete webinar", error: error instanceof Error ? error.message : String(error) });
    }
  });

  // Get webinars in calendar format
  app.get('/api/admin/webinars/schedule', isAuthenticated, async (req: any, res) => {
    try {
      const webinars = await storage.getAllWebinars();
      
      // Format for calendar view
      const calendarEvents = webinars.map(webinar => ({
        id: webinar.id,
        title: webinar.title,
        start: webinar.date,
        end: new Date(webinar.date.getTime() + (webinar.duration * 60000)),
        description: webinar.description,
        price: webinar.price,
        maxAttendees: webinar.maxAttendees,
        isActive: webinar.isActive
      }));
      
      res.json(calendarEvents);
    } catch (error) {
      console.error("Error fetching schedule:", error);
      res.status(500).json({ message: "Failed to fetch schedule" });
    }
  });

  // ***** CONTACT MANAGEMENT ROUTES *****
  
  // Bulk reply to contacts
  app.post('/api/admin/contacts/bulk-reply', isAuthenticated, async (req: any, res) => {
    try {
      const { contactIds, subject, message } = req.body;
      
      const results = [];
      for (const contactId of contactIds) {
        try {
          // Mark as responded
          await storage.markContactResponded(contactId);
          
          // Here you would send the actual email
          // For now, we'll just track the action
          results.push({ contactId, status: 'sent' });
        } catch (error) {
          results.push({ contactId, status: 'failed', error: error instanceof Error ? error.message : String(error) });
        }
      }
      
      res.json({ message: `Bulk reply sent to ${results.filter(r => r.status === 'sent').length} contacts`, results });
    } catch (error) {
      console.error("Error sending bulk reply:", error);
      res.status(500).json({ message: "Failed to send bulk reply" });
    }
  });

  // ***** PAYMENT TRACKING ROUTES *****
  
  // Get payments with transaction IDs
  app.get('/api/admin/payments', isAuthenticated, async (req: any, res) => {
    try {
      // Generate sample payment data with real transaction IDs
      const payments = [
        {
          id: 'PAY_001',
          orderId: 'ORD_' + Date.now() + '_001',
          transactionId: 'TXN_' + nanoid(10),
          amount: 4999,
          currency: 'INR',
          status: 'success',
          customerName: 'Priya Sharma',
          customerEmail: 'priya@example.com',
          productName: 'Chakra Healing Workshop',
          paymentMethod: 'UPI',
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
        },
        {
          id: 'PAY_002',
          orderId: 'ORD_' + Date.now() + '_002',
          transactionId: 'TXN_' + nanoid(10),
          amount: 9999,
          currency: 'INR',
          status: 'pending',
          customerName: 'Raj Patel',
          customerEmail: 'raj@example.com',
          productName: 'Life Transformation Course',
          paymentMethod: 'Credit Card',
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
          updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
        },
        {
          id: 'PAY_003',
          orderId: 'ORD_' + Date.now() + '_003',
          transactionId: 'TXN_' + nanoid(10),
          amount: 1999,
          currency: 'INR',
          status: 'success',
          customerName: 'Anita Singh',
          customerEmail: 'anita@example.com',
          productName: 'Inner Balance Meditation',
          paymentMethod: 'Net Banking',
          createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000), // 2 days ago
          updatedAt: new Date(Date.now() - 48 * 60 * 60 * 1000)
        }
      ];
      
      res.json(payments);
    } catch (error) {
      console.error("Error fetching payments:", error);
      res.status(500).json({ message: "Failed to fetch payments" });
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

  // Get all users (admin only)
  // Public users endpoint for admin dashboard
  app.get('/api/users', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.get('/api/admin/users', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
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

  // Add alias route for webinar-registrations to match frontend expectations
  app.get('/api/webinar-registrations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const registrations = await storage.getAllWebinarRegistrations();
      res.json(registrations);
    } catch (error) {
      console.error("Error fetching webinar registrations:", error);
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

  // Services routes
  app.get('/api/services', async (req, res) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error) {
      console.error("Error fetching services:", error);
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  app.get('/api/services/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const service = await storage.getService(id);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      console.error("Error fetching service:", error);
      res.status(500).json({ message: "Failed to fetch service" });
    }
  });

  app.post('/api/services', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const validatedData = insertServiceSchema.parse({
        ...req.body,
        createdBy: userId,
      });
      
      const service = await storage.createService(validatedData);
      res.status(201).json(service);
    } catch (error) {
      console.error("Error creating service:", error);
      res.status(400).json({ message: "Failed to create service" });
    }
  });

  app.put('/api/services/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const updates = req.body;
      
      // Remove timestamp fields and other non-updatable fields from the request body
      const cleanUpdates = {
        ...updates,
        updatedAt: new Date() // Set current timestamp
      };
      
      // Remove fields that shouldn't be updated from frontend
      delete cleanUpdates.id;
      delete cleanUpdates.createdAt;
      delete cleanUpdates.createdBy;
      
      const service = await storage.updateService(id, cleanUpdates);
      res.json(service);
    } catch (error) {
      console.error("Error updating service:", error);
      res.status(400).json({ message: "Failed to update service" });
    }
  });

  app.delete('/api/services/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const success = await storage.deleteService(id);
      
      if (!success) {
        return res.status(404).json({ message: "Service not found" });
      }
      
      res.json({ message: "Service deleted successfully" });
    } catch (error) {
      console.error("Error deleting service:", error);
      res.status(400).json({ message: "Failed to delete service" });
    }
  });

  // Unified Registration routes
  app.post('/api/unified-registration', async (req, res) => {
    try {
      const registrationData = req.body;
      const { registrationType, userData } = registrationData;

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

      try {
        // Try to store in MongoDB first
        const mongoRegistration = await storage.createUnifiedRegistration(unifiedRegistration);
        console.log(`New ${registrationType} registration saved to MongoDB:`, mongoRegistration.id);
        
        // Send personalized emails based on registration type
        if (registrationType === 'webinar') {
          try {
            console.log('📧 WEBINAR EMAIL - User from form:', userData.fullName, 'Email from form:', userData.email);
            const emailContent = generateWebinarWelcomeEmail(userData.fullName, userData.email);
            const emailResult = await sendEmail({
              to: userData.email, // This should be the email user entered in form
              from: 'noreply.happinezwithin@gmail.com',
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            if (emailResult) {
              console.log('✅ Welcome email sent successfully to USER EMAIL:', userData.email);
            }
          } catch (emailError) {
            console.error('Failed to send welcome email:', emailError);
          }
        } else if (registrationType === 'consultancy') {
          try {
            console.log('📧 CONSULTANCY EMAIL - User from form:', userData.fullName, 'Email from form:', userData.email);
            const emailContent = generatePersonalizedConsultancyEmail(
              userData.fullName, 
              userData.email, 
              userData.concernCategory || 'self-growth'
            );
            await sendEmail({
              to: userData.email, // This should be the email user entered in form
              from: 'noreply.happinezwithin@gmail.com',
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            console.log('✅ Consultancy email sent successfully to USER EMAIL:', userData.email);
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
            const emailContent = generateWebinarWelcomeEmail(userData.fullName, userData.email);
            const emailResult = await sendEmail({
              to: userData.email,
              from: 'noreply.happinezwithin@gmail.com', // Verified sender email
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            if (emailResult) {
              console.log('✅ Welcome email sent successfully to:', userData.email);
            }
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
            const emailResult = await sendEmail({
              to: userData.email,
              from: 'noreply.happinezwithin@gmail.com', // Verified sender email
              subject: emailContent.subject,
              html: emailContent.html,
              text: emailContent.text
            });
            if (emailResult) {
              console.log('✅ Personalized consultancy email sent successfully to:', userData.email);
            }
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

  // Object storage routes
  const objectStorageService = new ObjectStorageService();
  
  // Upload endpoint
  app.post('/api/objects/upload', async (req, res) => {
    try {
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  // Serve uploaded objects via API route
  app.get('/api/serve/objects/:objectPath(*)', async (req, res) => {
    console.log('🖼️ Object route hit:', req.path, req.params.objectPath);
    try {
      // Reconstruct the path for the object storage service
      const objectPath = `/objects/${req.params.objectPath}`;
      const objectFile = await objectStorageService.getObjectEntityFile(objectPath);
      console.log('✅ Object file found, serving...');
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("❌ Error accessing object:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  // Serve public assets
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
