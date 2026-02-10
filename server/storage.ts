import { users, leads, workers, seoPages, type User, type Lead, type Worker, type SeoPage, type InsertLead, type InsertWorker, type InsertSeoPage } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  createUser(user: User): Promise<User>;
  
  // Leads
  getLeads(): Promise<Lead[]>;
  createLead(lead: InsertLead): Promise<Lead>;
  
  // Workers
  getWorkers(): Promise<Worker[]>;
  createWorker(worker: InsertWorker): Promise<Worker>;
  
  // SEO Pages
  getSeoPages(): Promise<SeoPage[]>;
  createSeoPage(page: InsertSeoPage): Promise<SeoPage>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async createUser(user: User): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getLeads(): Promise<Lead[]> {
    return await db.select().from(leads);
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const [newLead] = await db.insert(leads).values(lead).returning();
    return newLead;
  }

  async getWorkers(): Promise<Worker[]> {
    return await db.select().from(workers);
  }

  async createWorker(worker: InsertWorker): Promise<Worker> {
    const [newWorker] = await db.insert(workers).values(worker).returning();
    return newWorker;
  }

  async getSeoPages(): Promise<SeoPage[]> {
    return await db.select().from(seoPages);
  }

  async createSeoPage(page: InsertSeoPage): Promise<SeoPage> {
    const [newPage] = await db.insert(seoPages).values(page).returning();
    return newPage;
  }
}

export const storage = new DatabaseStorage();
