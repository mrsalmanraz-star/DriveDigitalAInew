import express from 'express';
import { neuralWarden } from './engines/Neural_Warden';
const app = express();
app.use(express.json());
app.get('/api/status', (req, res) => res.json({ status: "TITANIUM_ONLINE", owner: "MD SALMAN", laws: "18K_SALARY_IRON_DOME" }));
app.listen(5000, '0.0.0.0', () => console.log("🔥 TITANIUM MONOLITH LIVE"));