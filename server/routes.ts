import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { z } from "zod";
import { seedDatabase } from "./seed";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Authentication
  await setupAuth(app);
  registerAuthRoutes(app);

  // Seed the database
  await seedDatabase();

  // === Stats ===
  app.get(api.stats.get.path, async (req, res) => {
    const stats = await storage.getStats();
    res.json(stats);
  });

  // === Jobs ===
  app.get(api.jobs.list.path, async (req, res) => {
    const { search, category, location, type, limit, offset } = req.query;
    const jobs = await storage.getJobs({
      search: search as string,
      category: category as string,
      location: location as string,
      type: type as string,
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
    });
    res.json(jobs);
  });

  app.get(api.jobs.get.path, async (req, res) => {
    const job = await storage.getJob(Number(req.params.id));
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  });

  app.post(api.jobs.create.path, isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const input = api.jobs.create.input.parse({
        ...req.body,
        postedBy: userId,
        status: "active",
      });
      const job = await storage.createJob(input);
      res.status(201).json(job);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        console.error(err);
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.patch(api.jobs.update.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.jobs.update.input.parse(req.body);
      const job = await storage.updateJob(Number(req.params.id), input);
      res.json(job);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.delete(api.jobs.delete.path, isAuthenticated, async (req, res) => {
    await storage.deleteJob(Number(req.params.id));
    res.status(204).send();
  });

  // === Applications ===
  app.get(api.applications.list.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any)?.claims?.sub;
    const applications = await storage.getApplications(userId);
    res.json(applications);
  });

  app.post(api.applications.create.path, isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const jobId = Number(req.params.jobId);
      const input = {
        ...req.body,
        jobId,
        userId,
      };
      const application = await storage.createApplication(input);
      res.status(201).json(application);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        console.error(err);
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.patch(api.applications.updateStatus.path, isAuthenticated, async (req, res) => {
    const { status } = req.body;
    const application = await storage.updateApplicationStatus(Number(req.params.id), status);
    res.json(application);
  });

  // === Saved Jobs ===
  app.get(api.savedJobs.list.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any)?.claims?.sub;
    const savedJobs = await storage.getSavedJobs(userId);
    res.json(savedJobs);
  });

  app.post(api.savedJobs.save.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any)?.claims?.sub;
    await storage.saveJob(userId, Number(req.params.jobId));
    res.status(201).json({ saved: true });
  });

  app.delete(api.savedJobs.unsave.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any)?.claims?.sub;
    await storage.unsaveJob(userId, Number(req.params.jobId));
    res.json({ saved: false });
  });

  return httpServer;
}
