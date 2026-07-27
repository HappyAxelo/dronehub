import "server-only";
import { and, desc, eq, asc } from "drizzle-orm";
import { db } from "@/db";
import {
  newsPosts,
  droneFleet,
  researchProjects,
  trainingPrograms,
  faculty,
  publications,
  partners,
} from "@/db/schema";

/**
 * Public read helpers. Every query is wrapped so a database hiccup renders an
 * empty state rather than crashing the page.
 */

export async function getPublishedNews() {
  try {
    return await db
      .select()
      .from(newsPosts)
      .where(eq(newsPosts.status, "published"))
      .orderBy(desc(newsPosts.publishedAt));
  } catch {
    return [];
  }
}

export async function getNewsBySlug(slug: string) {
  try {
    const [post] = await db
      .select()
      .from(newsPosts)
      .where(and(eq(newsPosts.slug, slug), eq(newsPosts.status, "published")))
      .limit(1);
    return post ?? null;
  } catch {
    return null;
  }
}

export async function getFleet() {
  try {
    return await db
      .select()
      .from(droneFleet)
      .where(eq(droneFleet.contentStatus, "published"))
      .orderBy(asc(droneFleet.sortOrder));
  } catch {
    return [];
  }
}

export async function getDroneBySlug(slug: string) {
  try {
    const [drone] = await db
      .select()
      .from(droneFleet)
      .where(eq(droneFleet.slug, slug))
      .limit(1);
    return drone ?? null;
  } catch {
    return null;
  }
}

export async function getResearch() {
  try {
    return await db
      .select()
      .from(researchProjects)
      .where(eq(researchProjects.contentStatus, "published"))
      .orderBy(desc(researchProjects.featured), desc(researchProjects.createdAt));
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    const [project] = await db
      .select()
      .from(researchProjects)
      .where(eq(researchProjects.slug, slug))
      .limit(1);
    return project ?? null;
  } catch {
    return null;
  }
}

export async function getTrainingPrograms() {
  try {
    return await db
      .select()
      .from(trainingPrograms)
      .orderBy(asc(trainingPrograms.sortOrder));
  } catch {
    return [];
  }
}

export async function getFaculty() {
  try {
    return await db
      .select()
      .from(faculty)
      .orderBy(asc(faculty.sortOrder));
  } catch {
    return [];
  }
}

export async function getPartners() {
  try {
    return await db.select().from(partners).orderBy(asc(partners.sortOrder));
  } catch {
    return [];
  }
}

export async function getPublications() {
  try {
    return await db
      .select()
      .from(publications)
      .orderBy(desc(publications.year));
  } catch {
    return [];
  }
}
