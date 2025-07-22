import { users, type User, type InsertUser, newsletterSubscriptions, type NewsletterSubscription, type InsertNewsletterSubscription, fanMessages, type FanMessage, type InsertFanMessage, bookingRequests, type BookingRequest, type InsertBookingRequest } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  getNewsletterSubscriptions(): Promise<NewsletterSubscription[]>;
  
  createFanMessage(message: InsertFanMessage): Promise<FanMessage>;
  getFanMessages(): Promise<FanMessage[]>;
  likeFanMessage(id: number): Promise<FanMessage | undefined>;
  
  createBookingRequest(booking: InsertBookingRequest): Promise<BookingRequest>;
  getBookingRequests(): Promise<BookingRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private newsletters: Map<number, NewsletterSubscription>;
  private messages: Map<number, FanMessage>;
  private bookings: Map<number, BookingRequest>;
  private currentUserId: number;
  private currentNewsletterId: number;
  private currentMessageId: number;
  private currentBookingId: number;

  constructor() {
    this.users = new Map();
    this.newsletters = new Map();
    this.messages = new Map();
    this.bookings = new Map();
    this.currentUserId = 1;
    this.currentNewsletterId = 1;
    this.currentMessageId = 1;
    this.currentBookingId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    // Check if email already exists
    const existing = Array.from(this.newsletters.values()).find(
      (sub) => sub.email === subscription.email
    );
    if (existing) {
      throw new Error("Email already subscribed");
    }

    const id = this.currentNewsletterId++;
    const newSubscription: NewsletterSubscription = {
      ...subscription,
      id,
      createdAt: new Date(),
    };
    this.newsletters.set(id, newSubscription);
    return newSubscription;
  }

  async getNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return Array.from(this.newsletters.values());
  }

  async createFanMessage(message: InsertFanMessage): Promise<FanMessage> {
    const id = this.currentMessageId++;
    const newMessage: FanMessage = {
      ...message,
      id,
      city: message.city || null,
      likes: 0,
      createdAt: new Date(),
    };
    this.messages.set(id, newMessage);
    return newMessage;
  }

  async getFanMessages(): Promise<FanMessage[]> {
    return Array.from(this.messages.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async likeFanMessage(id: number): Promise<FanMessage | undefined> {
    const message = this.messages.get(id);
    if (message) {
      message.likes++;
      this.messages.set(id, message);
      return message;
    }
    return undefined;
  }

  async createBookingRequest(booking: InsertBookingRequest): Promise<BookingRequest> {
    const id = this.currentBookingId++;
    const newBooking: BookingRequest = {
      ...booking,
      id,
      organization: booking.organization || null,
      expectedAttendance: booking.expectedAttendance || null,
      startTime: booking.startTime || null,
      duration: booking.duration || null,
      budgetRange: booking.budgetRange || null,
      specialRequests: booking.specialRequests || null,
      createdAt: new Date(),
    };
    this.bookings.set(id, newBooking);
    return newBooking;
  }

  async getBookingRequests(): Promise<BookingRequest[]> {
    return Array.from(this.bookings.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}

export const storage = new MemStorage();
