import { pgTable, text, serial, integer, boolean, timestamp, varchar, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === USERS ===
export const users = pgTable("users", {
  id: varchar("id").primaryKey(),
  email: text("email").unique(),
  name: text("name"),
  role: text("role").default("USER"), // USER, ADMIN, GOD
  createdAt: timestamp("created_at").defaultNow(),
});

// === LEADS ===
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  need: text("need").notNull(),
  city: text("city").notNull(),
  budget: integer("budget"),
  status: text("status").default("NEW"),
  assignedWorkerId: integer("assigned_worker_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === WORKERS ===
export const workers = pgTable("workers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  status: text("status").default("Available"),
  rating: text("rating").default("5.0"),
  salary: integer("salary").notNull(),
  verified: boolean("verified").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SEO PAGES ===
export const seoPages = pgTable("seo_pages", {
  id: serial("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  city: text("city").notNull(),
  role: text("role").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===
export const leadsRelations = relations(leads, ({ one }) => ({
  worker: one(workers, {
    fields: [leads.assignedWorkerId],
    references: [workers.id],
  }),
}));

// === INSERT SCHEMAS ===
export const insertUserSchema = createInsertSchema(users);
export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, createdAt: true });
export const insertWorkerSchema = createInsertSchema(workers).omit({ id: true, createdAt: true });
export const insertSeoPageSchema = createInsertSchema(seoPages).omit({ id: true, createdAt: true });

// === TYPES ===
export type User = typeof users.$inferSelect;
export type Lead = typeof leads.$inferSelect;
export type Worker = typeof workers.$inferSelect;
export type SeoPage = typeof seoPages.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type InsertWorker = z.infer<typeof insertWorkerSchema>;
export type InsertSeoPage = z.infer<typeof insertSeoPageSchema>;
