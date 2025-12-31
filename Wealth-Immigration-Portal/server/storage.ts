import { db } from "./db";
import { jobs, socialMedia, type InsertJob, type Job, type InsertSocialMedia, type SocialMedia } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getJobs(): Promise<Job[]>;
  createJob(job: InsertJob): Promise<Job>;
  deleteJob(id: number): Promise<void>;
  getSocialMedia(): Promise<SocialMedia[]>;
  createSocialMedia(social: InsertSocialMedia): Promise<SocialMedia>;
  deleteSocialMedia(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getJobs(): Promise<Job[]> {
    return await db.select().from(jobs).orderBy(jobs.createdAt);
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const [job] = await db.insert(jobs).values(insertJob).returning();
    return job;
  }

  async deleteJob(id: number): Promise<void> {
    await db.delete(jobs).where(eq(jobs.id, id));
  }

  async getSocialMedia(): Promise<SocialMedia[]> {
    return await db.select().from(socialMedia).orderBy(socialMedia.createdAt);
  }

  async createSocialMedia(insertSocial: InsertSocialMedia): Promise<SocialMedia> {
    const [social] = await db.insert(socialMedia).values(insertSocial).returning();
    return social;
  }

  async deleteSocialMedia(id: number): Promise<void> {
    await db.delete(socialMedia).where(eq(socialMedia.id, id));
  }
}

export const storage = new DatabaseStorage();
