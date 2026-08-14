import {
  pgTable,
  pgEnum,
  uuid,
  text,
  varchar,
  timestamp,
  integer,
  boolean,
  jsonb,
  date,
} from "drizzle-orm/pg-core";

/* ─────────────────────────── Enums ─────────────────────────── */

export const roleEnum = pgEnum("role", [
  "admin",
  "editor",
  "researcher",
  "viewer",
]);

export const statusEnum = pgEnum("content_status", [
  "draft",
  "published",
  "archived",
]);

export const projectStatusEnum = pgEnum("project_status", [
  "planned",
  "active",
  "completed",
]);

export const newsCategoryEnum = pgEnum("news_category", [
  "research",
  "training",
  "events",
  "partnerships",
  "innovation",
  "awards",
  "announcements",
]);

export const applicationKindEnum = pgEnum("application_kind", [
  "training",
  "research_collaboration",
  "industry_collaboration",
]);

/* ─────────────────────────── Auth ─────────────────────────── */

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 160 }).notNull(),
  passwordHash: text("password_hash").notNull(),
  role: roleEnum("role").notNull().default("viewer"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────── Research & Innovation ─────────────────────── */

export const researchProjects = pgTable("research_projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  title: varchar("title", { length: 260 }).notNull(),
  summary: text("summary"),
  heroImage: text("hero_image"),
  backgroundVideo: text("background_video"),
  objectives: jsonb("objectives").$type<string[]>().default([]),
  status: projectStatusEnum("status").notNull().default("active"),
  fundingPartners: jsonb("funding_partners").$type<string[]>().default([]),
  team: jsonb("team").$type<string[]>().default([]),
  githubUrl: text("github_url"),
  datasetUrl: text("dataset_url"),
  impact: text("impact"),
  featured: boolean("featured").notNull().default(false),
  contentStatus: statusEnum("content_status").notNull().default("published"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Drone Fleet ─────────────────────────── */

export const droneFleet = pgTable("drone_fleet", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  name: varchar("name", { length: 200 }).notNull(),
  category: varchar("category", { length: 120 }),
  image: text("image"),
  video: text("video"),
  specs: jsonb("specs").$type<Record<string, string>>().default({}),
  applications: jsonb("applications").$type<string[]>().default([]),
  sensors: jsonb("sensors").$type<string[]>().default([]),
  payload: varchar("payload", { length: 120 }),
  endurance: varchar("endurance", { length: 120 }),
  range: varchar("range", { length: 120 }),
  software: varchar("software", { length: 160 }),
  sortOrder: integer("sort_order").notNull().default(0),
  contentStatus: statusEnum("content_status").notNull().default("published"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── News ─────────────────────────── */

export const newsPosts = pgTable("news_posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  title: varchar("title", { length: 260 }).notNull(),
  excerpt: text("excerpt"),
  body: text("body"),
  coverImage: text("cover_image"),
  category: newsCategoryEnum("category").notNull().default("announcements"),
  featured: boolean("featured").notNull().default(false),
  status: statusEnum("status").notNull().default("draft"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Events ─────────────────────────── */

export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  title: varchar("title", { length: 260 }).notNull(),
  description: text("description"),
  coverImage: text("cover_image"),
  location: varchar("location", { length: 200 }),
  startsAt: timestamp("starts_at", { withTimezone: true }),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  registrationUrl: text("registration_url"),
  status: statusEnum("status").notNull().default("published"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Publications ─────────────────────────── */

export const publications = pgTable("publications", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  authors: text("authors"),
  category: varchar("category", { length: 120 }),
  year: integer("year"),
  venue: varchar("venue", { length: 260 }),
  doi: varchar("doi", { length: 160 }),
  pdfUrl: text("pdf_url"),
  citation: text("citation"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Gallery ─────────────────────────── */

export const galleryItems = pgTable("gallery_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 220 }),
  type: varchar("type", { length: 20 }).notNull().default("image"), // image | video
  url: text("url").notNull(),
  thumbnail: text("thumbnail"),
  category: varchar("category", { length: 120 }),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Partners ─────────────────────────── */

export const partners = pgTable("partners", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 200 }).notNull(),
  logo: text("logo"),
  url: text("url"),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Training ─────────────────────────── */

export const trainingPrograms = pgTable("training_programs", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  title: varchar("title", { length: 260 }).notNull(),
  summary: text("summary"),
  duration: varchar("duration", { length: 120 }),
  level: varchar("level", { length: 80 }),
  topics: jsonb("topics").$type<string[]>().default([]),
  nextCohort: date("next_cohort"),
  certification: boolean("certification").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── People / Faculty ─────────────────────────── */

export const faculty = pgTable("faculty", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  name: varchar("name", { length: 200 }).notNull(),
  role: varchar("role", { length: 160 }),
  category: varchar("category", { length: 80 }), // leadership | researcher | student | engineer | staff
  photo: text("photo"),
  bio: text("bio"),
  interests: jsonb("interests").$type<string[]>().default([]),
  email: varchar("email", { length: 255 }),
  scholarUrl: text("scholar_url"),
  linkedinUrl: text("linkedin_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Downloads / Datasets ─────────────────────────── */

export const downloads = pgTable("downloads", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 220 }).notNull(),
  description: text("description"),
  fileUrl: text("file_url").notNull(),
  category: varchar("category", { length: 120 }),
  downloadCount: integer("download_count").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────── Newsletter & Inbound forms ─────────────────── */

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  source: varchar("source", { length: 120 }).default("website"),
  confirmed: boolean("confirmed").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 260 }),
  body: text("body").notNull(),
  handled: boolean("handled").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  kind: applicationKindEnum("kind").notNull().default("training"),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  organization: varchar("organization", { length: 220 }),
  programSlug: varchar("program_slug", { length: 200 }),
  message: text("message"),
  reviewed: boolean("reviewed").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Analytics (lightweight) ─────────────────────────── */

export const pageViews = pgTable("page_views", {
  id: uuid("id").primaryKey().defaultRandom(),
  path: varchar("path", { length: 300 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────── Site settings (editable global text) ─────────────────── */

export const siteSettings = pgTable("site_settings", {
  id: uuid("id").primaryKey().defaultRandom(),
  // Brand
  logoUrl: text("logo_url"),
  siteName: varchar("site_name", { length: 200 }),
  shortName: varchar("short_name", { length: 100 }),
  org: varchar("org", { length: 300 }),
  parent: varchar("parent", { length: 300 }),
  tagline: text("tagline"),
  // About / Mission / Vision
  aboutIntro: text("about_intro"),
  mission: text("mission"),
  vision: text("vision"),
  // Contact
  email: varchar("email", { length: 255 }),
  phone: varchar("phone", { length: 80 }),
  addressLine1: varchar("address_line1", { length: 260 }),
  addressLine2: varchar("address_line2", { length: 260 }),
  addressCity: varchar("address_city", { length: 200 }),
  mapLabel: varchar("map_label", { length: 160 }),
  // Hero
  heroEyebrow: varchar("hero_eyebrow", { length: 200 }),
  heroLine1: varchar("hero_line1", { length: 120 }),
  heroLine2: varchar("hero_line2", { length: 120 }),
  heroLine3: varchar("hero_line3", { length: 120 }),
  heroSubtitle: text("hero_subtitle"),
  heroCtaPrimary: varchar("hero_cta_primary", { length: 80 }),
  heroCtaPrimaryHref: varchar("hero_cta_primary_href", { length: 200 }),
  heroCtaSecondary: varchar("hero_cta_secondary", { length: 80 }),
  heroCtaSecondaryHref: varchar("hero_cta_secondary_href", { length: 200 }),
  // Newsletter
  newsletterTitle: text("newsletter_title"),
  newsletterSubtitle: text("newsletter_subtitle"),
  // Footer + socials
  footerTagline: text("footer_tagline"),
  twitterUrl: text("twitter_url"),
  linkedinUrl: text("linkedin_url"),
  youtubeUrl: text("youtube_url"),
  githubUrl: text("github_url"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ─────────────────────────── Inferred types ─────────────────────────── */

export type SiteSettings = typeof siteSettings.$inferSelect;

export type User = typeof users.$inferSelect;
export type NewsPost = typeof newsPosts.$inferSelect;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type ResearchProject = typeof researchProjects.$inferSelect;
export type Drone = typeof droneFleet.$inferSelect;
