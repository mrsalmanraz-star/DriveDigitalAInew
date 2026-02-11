import fs from 'fs';
import { log } from '../index';

/**
 * NEURAL WARDEN: The System's Immune System
 * Monitors and auto-regenerates critical files every 15 seconds.
 */
class NeuralWarden {
  private criticalFiles: Record<string, string> = {};

  constructor() {
    log("🛡️ NEURAL WARDEN ACTIVE: SYSTEM INTEGRITY MONITORING...", "NeuralWarden");
    this.startMonitoring();
  }

  registerFile(path: string, content: string) {
    this.criticalFiles[path] = content;
  }

  private async startMonitoring() {
    setInterval(() => {
      Object.entries(this.criticalFiles).forEach(([path, content]) => {
        if (!fs.existsSync(path)) {
          log(`⚠️ INTEGRITY BREACH: ${path} missing. REGENERATING...`, "NeuralWarden");
          try {
            const dir = path.split('/').slice(0, -1).join('/');
            if (dir && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(path, content);
            log(`✅ RESTORED: ${path}`, "NeuralWarden");
          } catch (e) {
            log(`❌ REGEN FAILURE: ${path} - ${e}`, "NeuralWarden");
          }
        }
      });
    }, 15000);
  }
}

export const neuralWarden = new NeuralWarden();
