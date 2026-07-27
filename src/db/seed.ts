/**
 * Seed script — run with `npm run db:seed` after `npm run db:push`.
 * Creates the first admin user (from .env.local) and premium sample content.
 * Idempotent: uses onConflictDoNothing / email checks where practical.
 */
import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("✖ DATABASE_URL is not set. Add it to .env.local first.");
  process.exit(1);
}

const client = postgres(url, { prepare: false, max: 1 });
const db = drizzle(client, { schema });

async function main() {
  console.log("→ Seeding Drone Hub database…");

  /* ── Admin user ── */
  const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@dronehub.ur.ac.rw").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe!2026";
  const name = process.env.SEED_ADMIN_NAME ?? "Hub Administrator";

  const existing = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, email))
    .limit(1);

  if (existing.length === 0) {
    const passwordHash = await bcrypt.hash(password, 10);
    await db.insert(schema.users).values({ email, name, passwordHash, role: "admin" });
    console.log(`  ✓ Admin created: ${email}`);
  } else {
    console.log(`  • Admin already exists: ${email}`);
  }

  /* ── Partners ── */
  await db
    .insert(schema.partners)
    .values(
      [
        "University of Rwanda",
        "ACEIoT",
        "Auterion",
        "Rwanda Development Board",
        "GIZ",
        "Rwanda Civil Aviation Authority",
        "World Bank",
        "African Union",
      ].map((name, i) => ({ name, sortOrder: i }))
    )
    .onConflictDoNothing();
  console.log("  ✓ Partners seeded");

  /* ── Drone fleet ── */
  await db
    .insert(schema.droneFleet)
    .values([
      {
        slug: "dji-mavic-3-enterprise",
        name: "DJI Mavic 3 Enterprise",
        category: "Survey & Mapping",
        payload: "Integrated RTK",
        endurance: "45 min",
        range: "15 km",
        software: "DJI Pilot 2",
        applications: ["Mapping", "Inspection", "Survey"],
        sensors: ["4/3 CMOS", "Tele camera", "RTK module"],
        sortOrder: 0,
      },
      {
        slug: "dji-mavic-3-thermal",
        name: "DJI Mavic 3 Thermal",
        category: "Thermal Imaging",
        payload: "Thermal + visual",
        endurance: "45 min",
        range: "15 km",
        software: "DJI Pilot 2",
        applications: ["Search & rescue", "Agriculture", "Energy"],
        sensors: ["640×512 thermal", "Wide camera"],
        sortOrder: 1,
      },
      {
        slug: "fixed-wing-uav",
        name: "Fixed-Wing UAV",
        category: "Long-Endurance Mapping",
        payload: "Multispectral / RGB",
        endurance: "90 min",
        range: "60 km",
        software: "QGroundControl · PX4",
        applications: ["Large-area mapping", "Agriculture", "Environment"],
        sensors: ["RGB", "Multispectral"],
        sortOrder: 2,
      },
      {
        slug: "research-quadcopter",
        name: "Research Quadcopter (Pixhawk)",
        category: "Custom Platform",
        payload: "Modular (up to 2 kg)",
        endurance: "25 min",
        range: "8 km",
        software: "PX4 · ArduPilot · ROS",
        applications: ["Autonomy research", "CV", "Teaching"],
        sensors: ["Depth camera", "LiDAR", "GPS-RTK"],
        sortOrder: 3,
      },
    ])
    .onConflictDoNothing();
  console.log("  ✓ Drone fleet seeded");

  /* ── Research projects ── */
  await db
    .insert(schema.researchProjects)
    .values([
      {
        slug: "autonomous-crop-monitoring",
        title: "Autonomous Crop Monitoring with Edge AI",
        summary:
          "UAV-based multispectral capture with on-board inference for real-time crop health mapping across Rwandan farmland.",
        status: "active",
        featured: true,
        objectives: [
          "On-edge multispectral inference",
          "NDVI mapping pipeline",
          "Farmer-facing insights",
        ],
        fundingPartners: ["GIZ", "University of Rwanda"],
        impact: "Piloted across 3 districts",
      },
      {
        slug: "beyond-visual-line-of-sight",
        title: "BVLOS Corridor for Medical Logistics",
        summary:
          "Research into beyond-visual-line-of-sight flight corridors for autonomous medical payload delivery.",
        status: "active",
        featured: true,
        objectives: ["Corridor modelling", "Detect-and-avoid", "Regulatory framework"],
        fundingPartners: ["Rwanda Civil Aviation Authority"],
        impact: "Framework under review with RCAA",
      },
    ])
    .onConflictDoNothing();
  console.log("  ✓ Research projects seeded");

  /* ── Training programs ── */
  await db
    .insert(schema.trainingPrograms)
    .values([
      {
        slug: "drone-pilot-training",
        title: "Drone Pilot Training",
        summary: "Certified UAV piloting for survey, mapping and inspection missions.",
        duration: "2 weeks",
        level: "Beginner–Intermediate",
        topics: ["Airmanship", "Regulations", "Mission planning"],
        certification: true,
        sortOrder: 0,
      },
      {
        slug: "autonomous-flight-px4",
        title: "Autonomous Flight · PX4 / ArduPilot",
        summary: "Build and program autonomous multirotors with PX4, ROS and mission planners.",
        duration: "3 weeks",
        level: "Advanced",
        topics: ["PX4", "ROS", "Computer Vision", "Mission planning"],
        certification: true,
        sortOrder: 1,
      },
    ])
    .onConflictDoNothing();
  console.log("  ✓ Training programs seeded");

  /* ── News ── */
  await db
    .insert(schema.newsPosts)
    .values([
      {
        slug: "tot-auterion-40-professionals",
        title: "Hub trains 40 professionals in Training-of-Trainers with Auterion",
        excerpt:
          "Delivered under an MoU between the Rwanda Development Board and Auterion Ltd.",
        body: "The Drone Knowledge & Skills Hub delivered a Training-of-Trainers programme for University of Rwanda faculty, students and stakeholder institutions.",
        category: "partnerships",
        status: "published",
        featured: true,
        publishedAt: new Date(),
      },
      {
        slug: "giz-cohort-graduates",
        title: "62 professionals graduate in drone technology with GIZ",
        excerpt: "Expanding Rwanda's autonomous-systems workforce.",
        body: "Through collaboration with GIZ, the Hub graduated an additional cohort of professionals in applied drone technology.",
        category: "training",
        status: "published",
        featured: false,
        publishedAt: new Date(),
      },
    ])
    .onConflictDoNothing();
  console.log("  ✓ News seeded");

  /* ── Faculty ── */
  await db
    .insert(schema.faculty)
    .values([
      {
        slug: "lead-researcher",
        name: "Dr. Lead Researcher",
        role: "Director, Drone Hub",
        category: "leadership",
        interests: ["Autonomous systems", "Edge AI"],
        sortOrder: 0,
      },
      {
        slug: "senior-engineer",
        name: "Senior UAV Engineer",
        role: "Flight Systems Engineer",
        category: "engineer",
        interests: ["PX4", "Control systems"],
        sortOrder: 1,
      },
    ])
    .onConflictDoNothing();
  console.log("  ✓ Faculty seeded");

  console.log("✔ Seed complete.");
  await client.end();
}

main().catch(async (err) => {
  console.error("✖ Seed failed:", err);
  await client.end();
  process.exit(1);
});
