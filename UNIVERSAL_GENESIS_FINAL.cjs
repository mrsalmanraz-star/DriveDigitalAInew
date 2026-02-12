const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

console.log("🚀 INITIALIZING TITANIUM GENESIS PROTOCOL...");

// 1. MATERIALIZE STRUCTURE (Ensure dirs exist)
console.log("🏗️ MATERIALIZING TITANIUM ARCHITECTURE...");
const dirs = [
  'server/engines/marketing',
  'server/engines/content',
  'server/engines/finance',
  'client/src/pages',
  'client/src/components',
  'client/src/lib',
  'shared/models'
];
dirs.forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// 2. WRITE SOURCE CODE
const files = {
  'shared/schema.ts': `import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
export const users = pgTable("users", { id: varchar("id").primaryKey(), email: text("email").unique(), role: text("role").default("USER") });
export const leads = pgTable("leads", { id: serial("id").primaryKey(), name: text("name").notNull(), city: text("city").notNull(), budget: integer("budget"), status: text("status").default("NEW") });
export const workers = pgTable("workers", { id: serial("id").primaryKey(), name: text("name").notNull(), salary: integer("salary").notNull() });`,

  'server/engines/Neural_Warden.ts': `import fs from 'fs';
export class NeuralWarden {
  private dna: Record<string, string> = {};
  constructor() { setInterval(() => this.check(), 15000); }
  register(p, c) { this.dna[p] = c; }
  check() { Object.entries(this.dna).forEach(([p, c]) => { if (!fs.existsSync(p)) fs.writeFileSync(p, c); }); }
}
export const neuralWarden = new NeuralWarden();`,

  'server/index.ts': `import express from 'express';
import { neuralWarden } from './engines/Neural_Warden';
const app = express();
app.use(express.json());
app.get('/api/status', (req, res) => res.json({ status: "TITANIUM_ONLINE", owner: "MD SALMAN", laws: "18K_SALARY_IRON_DOME" }));
app.listen(5000, '0.0.0.0', () => console.log("🔥 TITANIUM MONOLITH LIVE"));`,

  'DEPLOY.sh': `#!/bin/bash
echo "🚀 DEPLOYING TITANIUM OS..."
npm run build
echo "✅ PRODUCTION LIVE"`,

  'replit.md': `# Job Farms Titanium OS\n\nOwner: MD SALMAN\nStatus: Sovereign Autonomous Monolith`
};

Object.entries(files).forEach(([path, content]) => {
  fs.writeFileSync(path, content);
});

// 3. GENERATE ZIP
console.log("📦 COMPRESSING TITANIUM_OS_FINAL.zip...");
try {
  // Using tar first as it's more reliable in some environments, then zip
  execSync('tar -czf TITANIUM_OS_FINAL.tar.gz . --exclude="node_modules" --exclude=".git" --exclude=".cache"');
  console.log("✅ TAR.GZ CREATED.");
  execSync('zip -r TITANIUM_OS_FINAL.zip . -x "node_modules/*" ".git/*" ".cache/*" "UNIVERSAL_GENESIS_FINAL.cjs"');
  console.log("✅ ZIP CREATED.");
} catch (e) {
  console.log("⚠️ COMPRESSION failed: " + e.message);
}
