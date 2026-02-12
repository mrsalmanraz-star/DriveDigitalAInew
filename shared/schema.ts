import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
export const users = pgTable("users", { id: varchar("id").primaryKey(), email: text("email").unique(), role: text("role").default("USER") });
export const leads = pgTable("leads", { id: serial("id").primaryKey(), name: text("name").notNull(), city: text("city").notNull(), budget: integer("budget"), status: text("status").default("NEW") });
export const workers = pgTable("workers", { id: serial("id").primaryKey(), name: text("name").notNull(), salary: integer("salary").notNull() });