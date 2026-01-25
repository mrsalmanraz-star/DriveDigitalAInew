import { pgTable, text, serial, integer, boolean, timestamp, varchar, jsonb, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export auth models
export * from "./models/auth";
import { users } from "./models/auth";

// === JOB CATEGORIES ===
export const jobCategories = [
  "IT",
  "Marketing",
  "Finance",
  "Healthcare",
  "Education",
  "Engineering",
  "Sales",
  "HR",
  "Operations",
  "Other"
] as const;

export const jobTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Remote"
] as const;

export const jobStatuses = [
  "active",
  "closed",
  "draft"
] as const;

export const applicationStatuses = [
  "pending",
  "reviewed",
  "shortlisted",
  "rejected",
  "hired"
] as const;

// === COMPANIES ===
export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  logo: text("logo"),
  website: text("website"),
  description: text("description"),
  location: text("location"),
  size: text("size"),
  industry: text("industry"),
  ownerId: varchar("owner_id").references(() => users.id),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// === JOBS ===
export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  companyId: integer("company_id").references(() => companies.id),
  companyName: text("company_name").notNull(),
  category: text("category", { enum: jobCategories }).notNull(),
  location: text("location").notNull(),
  type: text("type", { enum: jobTypes }).notNull(),
  salary: text("salary"),
  description: text("description").notNull(),
  requirements: text("requirements"),
  contactEmail: text("contact_email").notNull(),
  status: text("status", { enum: jobStatuses }).default("active"),
  postedBy: varchar("posted_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
});

// === JOB APPLICATIONS ===
export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  jobId: integer("job_id").notNull().references(() => jobs.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  coverLetter: text("cover_letter"),
  resumeUrl: text("resume_url"),
  status: text("status", { enum: applicationStatuses }).default("pending"),
  appliedAt: timestamp("applied_at").defaultNow(),
});

// === SAVED JOBS ===
export const savedJobs = pgTable("saved_jobs", {
  id: serial("id").primaryKey(),
  jobId: integer("job_id").notNull().references(() => jobs.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  savedAt: timestamp("saved_at").defaultNow(),
});

// === RELATIONS ===
export const companiesRelations = relations(companies, ({ one, many }) => ({
  owner: one(users, {
    fields: [companies.ownerId],
    references: [users.id],
  }),
  jobs: many(jobs),
}));

export const jobsRelations = relations(jobs, ({ one, many }) => ({
  company: one(companies, {
    fields: [jobs.companyId],
    references: [companies.id],
  }),
  postedByUser: one(users, {
    fields: [jobs.postedBy],
    references: [users.id],
  }),
  applications: many(applications),
  savedBy: many(savedJobs),
}));

export const applicationsRelations = relations(applications, ({ one }) => ({
  job: one(jobs, {
    fields: [applications.jobId],
    references: [jobs.id],
  }),
  user: one(users, {
    fields: [applications.userId],
    references: [users.id],
  }),
}));

export const savedJobsRelations = relations(savedJobs, ({ one }) => ({
  job: one(jobs, {
    fields: [savedJobs.jobId],
    references: [jobs.id],
  }),
  user: one(users, {
    fields: [savedJobs.userId],
    references: [users.id],
  }),
}));

// === INSERT SCHEMAS ===
export const insertCompanySchema = createInsertSchema(companies).omit({ id: true, createdAt: true });
export const insertJobSchema = createInsertSchema(jobs).omit({ id: true, createdAt: true });
export const insertApplicationSchema = createInsertSchema(applications).omit({ id: true, appliedAt: true });

// === TYPES ===
export type Company = typeof companies.$inferSelect;
export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type Job = typeof jobs.$inferSelect;
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Application = typeof applications.$inferSelect;
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type SavedJob = typeof savedJobs.$inferSelect;
