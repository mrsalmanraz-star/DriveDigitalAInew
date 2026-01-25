import { db } from "./db";
import { eq, ilike, and, or, desc, sql } from "drizzle-orm";
import {
  users, jobs, companies, applications, savedJobs,
  type Job, type InsertJob, type Company, type Application, type InsertApplication
} from "@shared/schema";

export interface IStorage {
  // Jobs
  getJobs(filters?: { search?: string; category?: string; location?: string; type?: string; limit?: number; offset?: number }): Promise<Job[]>;
  getJob(id: number): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: number, updates: Partial<InsertJob>): Promise<Job>;
  deleteJob(id: number): Promise<void>;
  
  // Applications
  getApplications(userId: string): Promise<Application[]>;
  getJobApplications(jobId: number): Promise<Application[]>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplicationStatus(id: number, status: string): Promise<Application>;
  
  // Saved Jobs
  getSavedJobs(userId: string): Promise<Job[]>;
  saveJob(userId: string, jobId: number): Promise<void>;
  unsaveJob(userId: string, jobId: number): Promise<void>;
  isJobSaved(userId: string, jobId: number): Promise<boolean>;
  
  // Stats
  getStats(): Promise<{ totalJobs: number; totalCompanies: number; totalCandidates: number }>;
}

export class DatabaseStorage implements IStorage {
  // Jobs
  async getJobs(filters?: { search?: string; category?: string; location?: string; type?: string; limit?: number; offset?: number }): Promise<Job[]> {
    let query = db.select().from(jobs).where(eq(jobs.status, "active"));
    
    const conditions: any[] = [eq(jobs.status, "active")];
    
    if (filters?.search) {
      conditions.push(
        or(
          ilike(jobs.title, `%${filters.search}%`),
          ilike(jobs.companyName, `%${filters.search}%`),
          ilike(jobs.description, `%${filters.search}%`)
        )
      );
    }
    
    if (filters?.category) {
      conditions.push(eq(jobs.category, filters.category));
    }
    
    if (filters?.location) {
      conditions.push(ilike(jobs.location, `%${filters.location}%`));
    }
    
    if (filters?.type) {
      conditions.push(eq(jobs.type, filters.type));
    }
    
    const results = await db
      .select()
      .from(jobs)
      .where(and(...conditions))
      .orderBy(desc(jobs.createdAt))
      .limit(filters?.limit || 20)
      .offset(filters?.offset || 0);
    
    return results;
  }

  async getJob(id: number): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(job: InsertJob): Promise<Job> {
    const [newJob] = await db.insert(jobs).values(job).returning();
    return newJob;
  }

  async updateJob(id: number, updates: Partial<InsertJob>): Promise<Job> {
    const [updatedJob] = await db.update(jobs).set(updates).where(eq(jobs.id, id)).returning();
    return updatedJob;
  }

  async deleteJob(id: number): Promise<void> {
    await db.delete(jobs).where(eq(jobs.id, id));
  }

  // Applications
  async getApplications(userId: string): Promise<Application[]> {
    return await db.select().from(applications).where(eq(applications.userId, userId));
  }

  async getJobApplications(jobId: number): Promise<Application[]> {
    return await db.select().from(applications).where(eq(applications.jobId, jobId));
  }

  async createApplication(application: InsertApplication): Promise<Application> {
    const [newApp] = await db.insert(applications).values(application).returning();
    return newApp;
  }

  async updateApplicationStatus(id: number, status: string): Promise<Application> {
    const [updated] = await db.update(applications).set({ status: status as any }).where(eq(applications.id, id)).returning();
    return updated;
  }

  // Saved Jobs
  async getSavedJobs(userId: string): Promise<Job[]> {
    const saved = await db
      .select({ job: jobs })
      .from(savedJobs)
      .innerJoin(jobs, eq(savedJobs.jobId, jobs.id))
      .where(eq(savedJobs.userId, userId));
    return saved.map(s => s.job);
  }

  async saveJob(userId: string, jobId: number): Promise<void> {
    await db.insert(savedJobs).values({ userId, jobId }).onConflictDoNothing();
  }

  async unsaveJob(userId: string, jobId: number): Promise<void> {
    await db.delete(savedJobs).where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)));
  }

  async isJobSaved(userId: string, jobId: number): Promise<boolean> {
    const [saved] = await db.select().from(savedJobs).where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)));
    return !!saved;
  }

  // Stats
  async getStats(): Promise<{ totalJobs: number; totalCompanies: number; totalCandidates: number }> {
    const [jobCount] = await db.select({ count: sql<number>`count(*)` }).from(jobs).where(eq(jobs.status, "active"));
    const [companyCount] = await db.select({ count: sql<number>`count(distinct ${jobs.companyName})` }).from(jobs);
    const [userCount] = await db.select({ count: sql<number>`count(*)` }).from(users);
    
    return {
      totalJobs: Number(jobCount?.count || 0),
      totalCompanies: Number(companyCount?.count || 0),
      totalCandidates: Number(userCount?.count || 0),
    };
  }
}

export const storage = new DatabaseStorage();
