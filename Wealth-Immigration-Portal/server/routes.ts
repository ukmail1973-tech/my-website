import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { setupAdminAuth, isAdminAuthenticated, setAdminSession, clearAdminSession, getAdminUsername } from "./replit_integrations/auth/admin-auth";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth setup
  await setupAuth(app);
  registerAuthRoutes(app);
  setupAdminAuth(app);

  // Admin login routes
  app.post("/api/admin/login", (req: any, res) => {
    const { username, password } = req.body;
    
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (username === adminUsername && password === adminPassword) {
      setAdminSession(req, username);
      return res.json({ success: true, message: "Login successful" });
    }

    res.status(401).json({ message: "Invalid username or password" });
  });

  app.get("/api/admin/session", (req: any, res) => {
    const username = getAdminUsername(req);
    if (username) {
      return res.json({ username });
    }
    res.status(401).json({ message: "Not authenticated" });
  });

  app.post("/api/admin/logout", (req: any, res) => {
    clearAdminSession(req);
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logout successful" });
    });
  });

  // Jobs routes
  app.get(api.jobs.list.path, async (req, res) => {
    const jobs = await storage.getJobs();
    res.json(jobs);
  });

  app.post(api.jobs.create.path, isAdminAuthenticated, async (req, res) => {
    try {
      const input = api.jobs.create.input.parse(req.body);
      const job = await storage.createJob(input);
      res.status(201).json(job);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.jobs.delete.path, isAdminAuthenticated, async (req, res) => {
    await storage.deleteJob(Number(req.params.id));
    res.status(204).send();
  });

  // Social Media routes
  app.get(api.socialMedia.list.path, async (req, res) => {
    const social = await storage.getSocialMedia();
    res.json(social);
  });

  app.post(api.socialMedia.create.path, isAdminAuthenticated, async (req, res) => {
    try {
      const input = api.socialMedia.create.input.parse(req.body);
      const social = await storage.createSocialMedia(input);
      res.status(201).json(social);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.socialMedia.delete.path, isAdminAuthenticated, async (req, res) => {
    await storage.deleteSocialMedia(Number(req.params.id));
    res.status(204).send();
  });

  // Seed database
  const existing = await storage.getJobs();
  if (existing.length === 0) {
    const templates = [
      { title: "Software Engineer", salary: "$120,000", country: "UAE", description: "Full stack developer needed for growing tech firm." },
      { title: "Construction Manager", salary: "$90,000", country: "Saudi Arabia", description: "Oversee large scale commercial projects." },
      { title: "Nurse", salary: "$65,000", country: "UK", description: "Registered nurses for private hospital." },
      { title: "Electrician", salary: "$55,000", country: "Qatar", description: "Industrial electrician for site work." },
      { title: "Sales Executive", salary: "$70,000", country: "UAE", description: "B2B sales professional for real estate." },
      { title: "Accountant", salary: "$60,000", country: "Canada", description: "CPA qualified accountant for audit firm." },
      { title: "Chef", salary: "$50,000", country: "Australia", description: "Head chef for italian restaurant." },
      { title: "Driver", salary: "$40,000", country: "UAE", description: "Luxury car driver for VIP clients." },
      { title: "Teacher", salary: "$55,000", country: "China", description: "ESL teacher for international school." },
      { title: "Plumber", salary: "$45,000", country: "Germany", description: "Residential plumbing maintenance." }
    ];
    for (const job of templates) {
      await storage.createJob(job);
    }
  }

  const existingSocial = await storage.getSocialMedia();
  if (existingSocial.length === 0) {
    await storage.createSocialMedia({ platform: "facebook", url: "https://facebook.com" });
    await storage.createSocialMedia({ platform: "instagram", url: "https://instagram.com" });
    await storage.createSocialMedia({ platform: "x", url: "https://x.com" });
  }

  return httpServer;
}
