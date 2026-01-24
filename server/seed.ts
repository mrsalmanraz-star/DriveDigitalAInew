import { storage } from "./storage";
import { users } from "@shared/models/auth";
import { db } from "./db";
import { eq } from "drizzle-orm";

export async function seed() {
  // Check if we have any organizations
  const orgs = await storage.getOrganizations();
  if (orgs.length > 0) return;

  console.log("Seeding database...");

  // We need a user to assign things to.
  // In a real scenario, we'd wait for the first user, but for demo purposes, 
  // we might just create the structure and let the first user claim it 
  // or we just seed public data if possible.
  // However, our schema enforces constraints.
  
  // Strategy: We will create a "System Admin" user if one doesn't exist for demo purposes
  // OR we just wait.
  // Actually, the prompt says "mrsalmanraz@gmail.com has permanent Super Admin status".
  // Let's creating a placeholder org that users can join or see.
  
  // Since we have foreign key constraints, we can't create projects without an org,
  // and we can't create an org members without a user.
  // But we CAN create an Organization without a user relation directly on the org table (it's in members).
  
  const demoOrg = await storage.createOrganization({
    name: "DriveDigitalAI Core",
    slug: "drivedigital-core",
    logoUrl: "https://ui-avatars.com/api/?name=DD&background=0D8ABC&color=fff"
  });
  
  const project = await storage.createProject({
    organizationId: demoOrg.id,
    name: "Global OS Rewrite",
    description: "The next generation operating system.",
    status: "active"
  });
  
  await storage.createTask({
    projectId: project.id,
    title: "Initialize System Core",
    description: "Bootstrapping the foundational layers.",
    status: "done"
  });

  await storage.createTask({
    projectId: project.id,
    title: "Implement Auth",
    description: "Secure login with Replit Auth.",
    status: "in_progress"
  });

  await storage.createTask({
    projectId: project.id,
    title: "Design Glassmorphism UI",
    description: "Implement the luxury dark mode.",
    status: "todo"
  });

  console.log("Seeding complete.");
}
