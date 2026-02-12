import fs from 'fs';
export class NeuralWarden {
  private dna: Record<string, string> = {};
  constructor() { setInterval(() => this.check(), 15000); }
  register(p, c) { this.dna[p] = c; }
  check() { Object.entries(this.dna).forEach(([p, c]) => { if (!fs.existsSync(p)) fs.writeFileSync(p, c); }); }
}
export const neuralWarden = new NeuralWarden();