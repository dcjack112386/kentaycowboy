import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const fanMessages = pgTable("fan_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city"),
  message: text("message").notNull(),
  likes: integer("likes").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bookingRequests = pgTable("booking_requests", {
  id: serial("id").primaryKey(),
  contactName: text("contact_name").notNull(),
  organization: text("organization"),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  eventType: text("event_type").notNull(),
  expectedAttendance: integer("expected_attendance"),
  eventDate: text("event_date").notNull(),
  startTime: text("start_time"),
  duration: text("duration"),
  location: text("location").notNull(),
  budgetRange: text("budget_range"),
  specialRequests: text("special_requests"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // Price in cents
  image: text("image").notNull(),
  category: text("category").notNull(),
  inStock: boolean("in_stock").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  total: integer("total").notNull(), // Total in cents
  status: text("status").notNull().default("pending"), // pending, paid, shipped, delivered
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").references(() => orders.id).notNull(),
  productId: integer("product_id").references(() => products.id).notNull(),
  quantity: integer("quantity").notNull(),
  price: integer("price").notNull(), // Price at time of purchase in cents
  size: text("size"),
  color: text("color"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertNewsletterSchema = createInsertSchema(newsletterSubscriptions).pick({
  email: true,
});

export const insertFanMessageSchema = createInsertSchema(fanMessages).pick({
  name: true,
  city: true,
  message: true,
});

export const insertBookingSchema = createInsertSchema(bookingRequests).pick({
  contactName: true,
  organization: true,
  email: true,
  phone: true,
  eventType: true,
  expectedAttendance: true,
  eventDate: true,
  startTime: true,
  duration: true,
  location: true,
  budgetRange: true,
  specialRequests: true,
});

export const insertProductSchema = createInsertSchema(products).pick({
  name: true,
  description: true,
  price: true,
  image: true,
  category: true,
  inStock: true,
});

export const insertOrderSchema = createInsertSchema(orders).pick({
  email: true,
  name: true,
  address: true,
  city: true,
  state: true,
  zipCode: true,
  total: true,
});

export const insertOrderItemSchema = createInsertSchema(orderItems).pick({
  orderId: true,
  productId: true,
  quantity: true,
  price: true,
  size: true,
  color: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertNewsletterSubscription = z.infer<typeof insertNewsletterSchema>;
export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;

export type InsertFanMessage = z.infer<typeof insertFanMessageSchema>;
export type FanMessage = typeof fanMessages.$inferSelect;

export type InsertBookingRequest = z.infer<typeof insertBookingSchema>;
export type BookingRequest = typeof bookingRequests.$inferSelect;

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;
export type OrderItem = typeof orderItems.$inferSelect;
