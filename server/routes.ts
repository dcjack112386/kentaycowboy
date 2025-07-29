import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { insertNewsletterSchema, insertFanMessageSchema, insertBookingSchema } from "@shared/schema";
import { z } from "zod";
import { sendBookingNotification } from "./email";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter subscription
  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const subscription = await storage.createNewsletterSubscription(validatedData);
      res.json({ success: true, data: subscription });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid input", errors: error.errors });
      } else if (error instanceof Error && error.message === "Email already subscribed") {
        res.status(409).json({ message: "Email is already subscribed to our newsletter" });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Get all newsletter subscriptions (for admin purposes)
  app.get("/api/newsletter", async (req, res) => {
    try {
      const subscriptions = await storage.getNewsletterSubscriptions();
      res.json(subscriptions);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Fan messages
  app.post("/api/fan-messages", async (req, res) => {
    try {
      const validatedData = insertFanMessageSchema.parse(req.body);
      const message = await storage.createFanMessage(validatedData);
      res.json({ success: true, data: message });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid input", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Get all fan messages
  app.get("/api/fan-messages", async (req, res) => {
    try {
      const messages = await storage.getFanMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Like a fan message
  app.post("/api/fan-messages/:id/like", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid message ID" });
      }
      
      const message = await storage.likeFanMessage(id);
      if (!message) {
        return res.status(404).json({ message: "Message not found" });
      }
      
      res.json({ success: true, data: message });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Booking requests
  app.post("/api/booking", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBookingRequest(validatedData);
      
      // Send email notification to kentaybooking07@gmail.com
      const emailSent = await sendBookingNotification({
        contactName: validatedData.contactName,
        email: validatedData.email,
        phone: validatedData.phone,
        organization: validatedData.organization,
        eventType: validatedData.eventType,
        eventDate: validatedData.eventDate,
        location: validatedData.location,
        expectedAttendance: validatedData.expectedAttendance,
        startTime: validatedData.startTime,
        duration: validatedData.duration,
        budgetRange: validatedData.budgetRange,
        specialRequests: validatedData.specialRequests,
      });

      if (!emailSent) {
        console.warn('Failed to send booking notification email');
        // Still return success since the booking was saved
      }

      res.json({ success: true, data: booking });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid input", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Get all booking requests (for admin purposes)
  app.get("/api/booking", async (req, res) => {
    try {
      const bookings = await storage.getBookingRequests();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Stripe payment route for one-time payments
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, items } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        metadata: {
          items: JSON.stringify(items),
        },
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res
        .status(500)
        .json({ message: "Error creating payment intent: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
