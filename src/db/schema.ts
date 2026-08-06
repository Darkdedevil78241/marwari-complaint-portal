import { pgTable, serial, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";

export const complaints = pgTable("complaints", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  location: varchar("location", { length: 200 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  priority: varchar("priority", { length: 20 }).notNull().default("medium"),
  reporterName: varchar("reporter_name", { length: 100 }).notNull(),
  reporterEmail: varchar("reporter_email", { length: 150 }).notNull(),
  assignedTo: varchar("assigned_to", { length: 100 }),
  resolutionNotes: text("resolution_notes"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  role: varchar("role", { length: 20 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 150 }).notNull().unique(),
  mobile: varchar("mobile", { length: 20 }).notNull(),
  dob: varchar("dob", { length: 20 }),
  address: text("address"),
  gender: varchar("gender", { length: 20 }),
  courseOrDept: varchar("course_or_dept", { length: 100 }),
  semesterOrDesignation: varchar("semester_or_designation", { length: 100 }),
  photoUrl: text("photo_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const otpCodes = pgTable("otp_codes", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 150 }).notNull(),
  code: varchar("code", { length: 10 }).notNull(),
  purpose: varchar("purpose", { length: 20 }).notNull(),
  consumed: boolean("consumed").notNull().default(false),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type InsertComplaint = typeof complaints.$inferInsert;
export type SelectComplaint = typeof complaints.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type SelectUser = typeof users.$inferSelect;