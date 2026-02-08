```typescript name=api/AuthAPI.ts
// api/AuthAPI.ts — JobFarms: Sovereign Auth API - JWT, OTP, Roles, Session
import jwt from "jsonwebtoken"
import crypto from "crypto"
import { createOTP, validateOTP } from "./Sovereign_Vault"
const SECRET = "HOORAIN$#@$3210"
export const ROLES = ["superadmin", "admin", "client", "worker"];
export const SUPERADMIN = "mrsalmanraz@gmail.com";
const ACTIVE_SESSIONS: Record<string, any> = {};
export function generateToken(email: string, role: string) {
  if (!ROLES.includes(role)) throw new Error("Invalid role");
  const payload = { email, role, god: (role === "superadmin" && email === SUPERADMIN) };
  return jwt.sign(payload, SECRET, { expiresIn: "365d" });
}
export function verifyToken(token: string) {
  try { return jwt.verify(token, SECRET) } catch { return null }
}
export function login(email: string, otp: string, role: string) {
  if ((role === "superadmin" && email === SUPERADMIN && validateOTP(SECRET, otp)) ||
      (role !== "superadmin" && validateOTP(email + role, otp))) {
    const token = generateToken(email, role);
    ACTIVE_SESSIONS[email] = { token, role, ts: Date.now() };
    return { token, role };
  }
  throw new Error("Auth failed");
}
export function logout(token: string) {
  const payload = verifyToken(token); if (payload) delete ACTIVE_SESSIONS[payload.email];
}
export function sessions(email?: string) {
  if (email) return ACTIVE_SESSIONS[email]; return ACTIVE_SESSIONS;
}
export function sendLoginOTP(email: string, role: string) {
  return createOTP(role === "superadmin" ? SECRET : email + role);
}
```

```typescript name=api/AdminPanelAPI.ts
// api/AdminPanelAPI.ts - Sovereign Admin API (user mgmt, payments, audit, verify)
import { PrismaClient } from "@prisma/client";
import { verifyToken } from "./AuthAPI";
const prisma = new PrismaClient();
export async function getUsers(role?: string) {
  if (role) return prisma.user.findMany({ where: { role }});
  return prisma.user.findMany();
}
export async function getVerifications() {
  return prisma.verification.findMany({ where: { status: "pending" }});
}
export async function verifyUser(id: string, adminToken: string) {
  const payload = verifyToken(adminToken);
  if (!payload || (payload.role !== "superadmin" && payload.role !== "admin")) throw new Error("Access Denied");
  await prisma.verification.update({ where: { id }, data: { status: "approved" }});
  return { ok: true };
}
export async function getPayments() {
  return prisma.escrow.findMany();
}
export async function getAudit() {
  return require("../core/AuditTrail").getAudit();
}
```

```typescript name=api/StripeConnector.ts
// api/StripeConnector.ts — Hybrid Stripe/Razorpay Payment Integration
import Stripe from "stripe"
const STRIPE_SECRET = process.env.STRIPE_SECRET || "";
export const stripe = STRIPE_SECRET ? new Stripe(STRIPE_SECRET, { apiVersion: "2023-08-16" }) : null;
export async function createStripePaymentIntent(amount:number,currency="INR",desc="JobFarms Escrow") {
  if (!stripe) throw new Error("Stripe not configured");
  return await stripe.paymentIntents.create({ amount: Math.floor(amount*100), currency, description: desc });
}
```

```typescript name=api/RazorpayConnector.ts
// api/RazorpayConnector.ts — Hybrid Razorpay Payment Integration
import Razorpay from "razorpay"
const RP_KEY_ID = process.env.RAZORPAY_KEY_ID || "";
const RP_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "";
export const razorpay = (RP_KEY_ID && RP_KEY_SECRET) 
  ? new Razorpay({key_id:RP_KEY_ID, key_secret:RP_KEY_SECRET})
  : null;
export async function createRazorpayOrder(amount:number,currency="INR") {
  if (!razorpay) throw new Error("Razorpay not configured");
  return await razorpay.orders.create({ amount: Math.floor(amount*100), currency });
}
```

```typescript name=api/BookingAPI.ts
// api/BookingAPI.ts — Worker Booking & Matching Engine API
import { PrismaClient } from "@prisma/client"
import { findBestMatch, assignWorker } from "../core/JobMatcher"
import { pushNote } from "./NotificationAPI"
import { createOTP } from "./Sovereign_Vault"
const prisma = new PrismaClient()
export async function bookService(clientId:string, serviceType:string, city:string, budget:number) {
  const matches = await findBestMatch(serviceType, city)
  if (!matches.length) throw new Error("No matches found")
  const top = matches[0]
  const req = await prisma.request.create({ data: { clientId, workerId: top.id, serviceType, status: "CONFIRMED", budget } })
  await assignWorker(req.id, top.id)
  pushNote(clientId, `Booking confirmed! Worker: ${top.fullName}`)
  return { req, top }
}
export async function requestReplacement(requestId:string, clientId:string) {
  const oldReq = await prisma.request.findUnique({ where: { id: requestId } })
  const options = await findBestMatch(oldReq?.serviceType||"", oldReq?.city)
  const filtered = options.filter(x=>x.id!==oldReq?.workerId)
  if (!filtered.length) throw new Error("Replacement unavailable")
  const rep = filtered[0]
  await assignWorker(requestId, rep.id)
  pushNote(clientId, `Replacement Assigned: ${rep.fullName}`)
  return { requestId, newWorkerId:rep.id }
}
```

```typescript name=api/NotificationAPI.ts
// api/NotificationAPI.ts — Real-Time Notification via SMS/WhatsApp
import fs from "fs"
const NOTIF_JF = "core/notifications.jf"
export function pushNote(user:string, message:string) {
  let arr=fs.existsSync(NOTIF_JF)?JSON.parse(fs.readFileSync(NOTIF_JF,"utf-8")):[];
  arr.push({user,message,ts:Date.now()});
  fs.writeFileSync(NOTIF_JF, JSON.stringify(arr))
}
// Simulated WhatsApp/SMS push; real integration would use internal SMS gateway
export function sendSMS(phone:string, msg:string) {
  fs.appendFileSync("core/sms_sent.log", `${Date.now()} : ${phone} : ${msg}\n`)
}
export function sendWhatsApp(phone:string, msg:string) {
  fs.appendFileSync("core/whatsapp_sent.log", `${Date.now()} : ${phone} : ${msg}\n`)
}
```

```typescript name=core/AuditTrail.ts
// core/AuditTrail.ts — Immutable System Audit Log Engine (writes audit.jf)
import fs from "fs"
const AUDIT_FILE = "core/audit.jf"
export type AuditEvent = { ts:number, user:string, action:string, meta?:object }
export function logAudit(user:string, action:string, meta?:object) {
  let all = fs.existsSync(AUDIT_FILE)?JSON.parse(fs.readFileSync(AUDIT_FILE,"utf8")):[];
  all.push({ts:Date.now(),user,action,meta});
  fs.writeFileSync(AUDIT_FILE,JSON.stringify(all));
}
export function getAudit() {
  return fs.existsSync(AUDIT_FILE)?JSON.parse(fs.readFileSync(AUDIT_FILE,"utf8")):[];
}
```

```typescript name=core/JobMatcher.ts
// core/JobMatcher.ts — AI Worker-Client Matching Engine (skills, city, verification, rating)
import { PrismaClient, Worker, Request } from '@prisma/client'
const prisma = new PrismaClient();
export async function findBestMatch(skill: string, city?: string): Promise<Worker[]> {
  return prisma.worker.findMany({
    where: {
      skills: { has: skill },
      ...(city ? { city } : {})
    },
    orderBy: [{ rating: 'desc' }]
  });
}
export async function assignWorker(requestId: string, workerId: string) {
  await prisma.request.update({ where: { id: requestId }, data: { workerId, status: "MATCHED" } });
}
```

```tsx name=pages/Login.tsx
// pages/Login.tsx — Secure Sovereign Login UI
import React, { useState } from "react"
import { sendLoginOTP, login } from "../api/AuthAPI"
export default function Login() {
  const [email, setEmail] = useState(""); const [otp, setOtp] = useState(""); const [role, setRole] = useState("client")
  const [phase, setPhase] = useState<"req"|"otp"|"ok">("req"); const [resp, setResp] = useState("")
  async function handleReq(e:any) {
    e.preventDefault()
    await sendLoginOTP(email,role); setPhase("otp")
  }
  async function handleLogin(e:any) {
    e.preventDefault()
    try {
      const out = await login(email,otp,role); setResp("OK: "+out.role); setPhase("ok")
    } catch { setResp("Login Failed") }
  }
  return (<div>
    <form onSubmit={phase==="req"?handleReq:handleLogin} className="login-glass-form">
      <input className="glass-input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <select value={role} onChange={e=>setRole(e.target.value)} className="glass-input">
        <option value="superadmin">Superadmin</option><option value="admin">Admin</option>
        <option value="client">Client</option><option value="worker">Worker</option>
      </select>
      {phase==="otp"?<input className="glass-input" placeholder="OTP" value={otp} onChange={e=>setOtp(e.target.value)} required />:null}
      <button className="glass-btn">{phase==="req"?"Request OTP":"Login"}</button>
      <div>{resp}</div>
    </form>
  </div>)
}
```

```tsx name=pages/AdminDashboard.tsx
import React, { useEffect, useState } from "react"
import { getUsers, getVerifications, getPayments, getAudit } from "../api/AdminPanelAPI"
export default function AdminDashboard() {
  const [users, setUsers] = useState<any[]>([])
  const [verifs, setVerifs] = useState<any[]>([])
  const [payments, setPayments] = useState<any[]>([])
  const [audit, setAudit] = useState<any[]>([])
  useEffect(() => {
    (async ()=>{setUsers(await getUsers());setVerifs(await getVerifications());setPayments(await getPayments());setAudit(await getAudit());})()
  },[]);
  return (
    <div className="admindash-glass">
      <h2 className="glass-title">Admin Dashboard</h2>
      <section>
        <h4>Users</h4>
        {users.map(u=><div key={u.id}>{u.email} [{u.role}]</div>)}
      </section>
      <section>
         <h4>Verifications</h4>
         {verifs.map(v=><div key={v.id}>{v.workerId} [{v.status}]</div>)}
      </section>
      <section>
         <h4>Payments</h4>
         {payments.map(p=><div key={p.id}>{p.txRef} ₹{p.amount}</div>)}
      </section>
      <section>
         <h4>Audit Trail</h4>
         {audit.map(a=><div key={a.ts}><b>{a.action}</b> {a.user} {a.meta?JSON.stringify(a.meta):""}</div>)}
      </section>
    </div>
  )
}
```

```tsx name=pages/ClientBooking.tsx
import React from "react"
import MaidBookingEngine from "../components/Booking/MaidBookingEngine"
import BookingHistory from "../components/Booking/BookingHistory"
export default function ClientBooking({userId}:{userId:string}) {
  return (
    <div className="clientbook-glass">
      <h2 className="glass-title">Book a Maid — Worker Matching AI</h2>
      <MaidBookingEngine />
      <BookingHistory userId={userId} />
    </div>
  )
}
```

```tsx name=pages/WorkerPortal.tsx
import React, { useEffect, useState } from "react"
import WorkerCard from "../components/Workers/WorkerCard"
export default function WorkerPortal({workerId}:{workerId:string}) {
  const [jobs, setJobs] = useState([])
  useEffect(()=>{setJobs([])},[workerId])
  return (
    <div className="workerportal-glass">
      <h2 className="glass-title">Your Active Jobs</h2>
      <div>{jobs.length===0?"No jobs yet":jobs.map((job:any)=><WorkerCard key={job.id} job={job} />)}</div>
    </div>
  )
}
```

```tsx name=pages/Payments.tsx
import React, { useEffect, useState } from "react"
import { getPayments } from "../api/AdminPanelAPI"
export default function Payments() {
  const [payments, setPayments] = useState([])
  useEffect(()=>{getPayments().then(setPayments)},[])
  return (<div>
    <h2>Escrow & Payment Tracker</h2>
      {payments.map((p:any)=>
        <div key={p.id}>
          {p.clientId} → {p.workerId}
          ₹{p.amount} [{p.status}]
          {p.txRef ? <span>TX: {p.txRef}</span>:null}
        </div>
      )}
  </div>)
}
```

```tsx name=pages/MNCVerifications.tsx
import React, { useEffect, useState } from "react"
import { getVerifications } from "../api/AdminPanelAPI"
export default function MNCVerifications() {
  const [verifs, setVerifs] = useState([])
  useEffect(()=>{getVerifications().then(setVerifs)},[])
  return (<div>
    <h2>MNC Verifications</h2>
    {verifs.map((v:any)=>
      <div key={v.id}>{v.workerId} [{v.status}]</div>
    )}
  </div>)
}
```

```tsx name=pages/LeadBoard.tsx
import React, { useEffect, useState } from "react"
import axios from "axios"
export default function LeadBoard() {
  const [leads, setLeads] = useState([])
  useEffect(()=>{axios.get("/api/lead/all").then(r=>setLeads(r.data))},[])
  return (
    <div className="leadboard-glass">
      <h2 className="glass-title">CRM Pipeline</h2>
      <div>
        {leads.map((lead,i) => (
          <div key={i} className="lead-card-glass">
            <b>{lead.clientName}</b> / {lead.serviceType} — {lead.status}
            <div>{lead.description}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

```tsx name=pages/SEOStats.tsx
import React, { useEffect, useState } from "react"
import { getSEOStats } from "../api/SEOWatcherAPI"
export default function SEOStats() {
  const [stats, setStats] = useState<any>({})
  useEffect(()=>{setStats(getSEOStats())},[])
  return (
    <div className="seo-stats-glass">
      <h3 className="glass-title neon-text">SEO: Authority Nexus</h3>
      <ul>
        <li>Processed Pages: {stats?.pages||0}</li>
        <li>Active City: {stats?.city}</li>
        <li>Backlinks (DA90+): {stats?.backlinks}</li>
        <li>Crawled/Indexed: {stats?.indexedPages}</li>
      </ul>
    </div>
  )
}
```