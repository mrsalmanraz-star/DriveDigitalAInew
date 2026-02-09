import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";

// --- IMPORT SOVEREIGN ENGINES ---
import "./engines/marketing/SocialGhost";
import "./engines/content/AutoBlog";
import "./engines/finance/RevenueAI";

const app = express();
const httpServer = createServer(app);

// --- OMNI BRAIN DATA ---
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

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false }));

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

// --- SOVEREIGN API ROUTES ---
app.get('/api/status', (req, res) => {
  res.json({ status: "ONLINE", mode: "GOD", owner: "MD SALMAN", port: process.env.PORT || 5000 });
});

app.get('/api/leads', (req, res) => res.json(OmniBrain.leads));
app.get('/api/workers', (req, res) => res.json(OmniBrain.workers));
app.post('/api/assign', (req, res) => res.json({ success: true, msg: "WORKER AUTO-ASSIGNED" }));

app.post('/api/auth/god', (req, res) => {
  if (req.body.password === "HOORAIN$#@$3210" || req.body.otp === "123456") {
    return res.json({ token: "GOD_ACCESS", role: "GOD", owner: "MD SALMAN" });
  }
  res.status(401).json({ error: "DENIED" });
});

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    console.error("Internal Server Error:", err);

    if (res.headersSent) {
      return next(err);
    }

    return res.status(status).json({ message });
  });

  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  const port = parseInt(process.env.PORT || "5000", 10);
  httpServer.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${port}`);
    },
  );
})();
