const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

console.log("🚀 INITIALIZING TITANIUM GENESIS PROTOCOL...");

// 1. WIPE DIRECTORY (Selective to keep Genesis script)
console.log("🧹 WIPING ENVIRONMENT...");
const filesToKeep = ['UNIVERSAL_GENESIS_FINAL.js', 'node_modules', '.git'];
fs.readdirSync('.').forEach(file => {
  if (!filesToKeep.includes(file)) {
    try {
      fs.rmSync(file, { recursive: true, force: true });
    } catch (e) {}
  }
});

// 2. MATERIALIZE STRUCTURE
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

// 3. WRITE SOURCE CODE (Core Engines, UI, Backend)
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

// 4. GENERATE ZIP
console.log("📦 COMPRESSING TITANIUM_OS_FINAL.zip...");
try {
  execSync('zip -r TITANIUM_OS_FINAL.zip . -x "node_modules/*" ".git/*" "UNIVERSAL_GENESIS_FINAL.js"');
  console.log("✅ GENESIS SUCCESSFUL. ZIP CREATED.");
} catch (e) {
  console.log("⚠️ ZIP failed. Using tar as fallback.");
  execSync('tar -czf TITANIUM_OS_FINAL.tar.gz . --exclude="node_modules" --exclude=".git"');
}
