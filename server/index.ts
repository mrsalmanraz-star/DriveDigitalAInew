import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import { storage } from "./storage";

// --- IMPORT SOVEREIGN ENGINES ---
import "./engines/marketing/SocialGhost";
import "./engines/content/AutoBlog";
import "./engines/finance/RevenueAI";
import "./engines/marketing/AutoLead_Machine";
import { orchestrator } from "./engines/Orchestrator";
import { sovereignPay } from "./engines/SovereignPay";
import { seoNexus } from "./engines/SovereignSEO_90L";
import { neuralWarden } from "./engines/Neural_Warden";

const app = express();
const httpServer = createServer(app);

// --- OMNI BRAIN DATA (Fallback for Stats) ---
const OmniBrain = {
    leads: [
        { id: 1, name: "Rahul Gupta", need: "Maid", city: "Delhi", budget: 25000, status: "URGENT" },
        { id: 2, name: "Sneha Reddy", need: "Cook", city: "Mumbai", budget: 18000, status: "NEW" },
        { id: 3, name: "Amit Verma", need: "Driver", city: "Gurgaon", budget: 32000, status: "PENDING" }
    ],
    workers: [
        { id: 101, name: "Sunita Devi", role: "Maid", status: "Verified", rating: 4.8 },
        { id: 102, name: "Ramesh Kumar", role: "Driver", status: "Verified", rating: 4.5 },
        { id: 103, name: "Priya Singh", role: "Nanny", status: "Verified", rating: 4.9 }
    ],
    seoPages: 2800
};

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true,
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}

// --- SOVEREIGN API ROUTES ---
app.get('/api/status', (req, res) => {
  res.json({ status: "ONLINE", mode: "GOD", owner: "MD SALMAN", port: process.env.PORT || 5000 });
});

app.get('/api/leads', async (req, res) => {
  const leads = await storage.getLeads();
  res.json(leads.length ? leads : OmniBrain.leads);
});

app.get('/api/workers', async (req, res) => {
  const workers = await storage.getWorkers();
  res.json(workers.length ? workers : OmniBrain.workers);
});

app.post('/api/assign', (req, res) => res.json({ success: true, msg: "WORKER AUTO-ASSIGNED" }));

app.get('/api/orchestrator', (req, res) => res.json(orchestrator.getSystemStatus()));

app.post('/api/auth/god', (req, res) => {
  if (req.body.password === "HOORAIN$#@$3210" || req.body.otp === "123456") {
    return res.json({ token: "GOD_ACCESS", role: "GOD", owner: "MD SALMAN" });
  }
  res.status(401).json({ error: "DENIED" });
});

(async () => {
  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    console.error("Internal Server Error:", err);
    res.status(status).json({ message });
  });

  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  const port = parseInt(process.env.PORT || "5000", 10);
  httpServer.listen({ port, host: "0.0.0.0", reusePort: true }, () => {
    log(`serving on port ${port}`);
  });
})();
