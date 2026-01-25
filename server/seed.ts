import { db } from "./db";
import { jobs } from "@shared/schema";

export async function seedDatabase() {
  console.log("Checking if seed data exists...");
  
  const existingJobs = await db.select().from(jobs).limit(1);
  
  if (existingJobs.length > 0) {
    console.log("Database already seeded.");
    return;
  }
  
  console.log("Seeding database with sample jobs...");
  
  const sampleJobs = [
    {
      title: "Senior Software Engineer",
      companyName: "TCS",
      category: "IT" as const,
      location: "Mumbai",
      type: "Full-time" as const,
      salary: "₹15,00,000 - ₹25,00,000",
      description: "We are looking for a Senior Software Engineer to join our team. You will be responsible for developing high-quality applications, collaborating with cross-functional teams, and mentoring junior developers.",
      requirements: "5+ years of experience in software development, proficiency in Java/Python, experience with cloud services (AWS/Azure), strong problem-solving skills.",
      contactEmail: "careers@tcs.com",
      status: "active" as const,
    },
    {
      title: "Digital Marketing Manager",
      companyName: "Flipkart",
      category: "Marketing" as const,
      location: "Bangalore",
      type: "Full-time" as const,
      salary: "₹12,00,000 - ₹18,00,000",
      description: "Lead our digital marketing initiatives across all channels. Develop and execute marketing strategies to drive brand awareness and customer acquisition.",
      requirements: "4+ years in digital marketing, experience with SEO/SEM, social media marketing, analytics tools, excellent communication skills.",
      contactEmail: "hr@flipkart.com",
      status: "active" as const,
    },
    {
      title: "Financial Analyst",
      companyName: "HDFC Bank",
      category: "Finance" as const,
      location: "Delhi",
      type: "Full-time" as const,
      salary: "₹8,00,000 - ₹12,00,000",
      description: "Analyze financial data, prepare reports, and provide insights to support business decisions. Work with various departments to improve financial performance.",
      requirements: "MBA in Finance, 2+ years of experience, proficiency in Excel and financial modeling, CFA preferred.",
      contactEmail: "recruitment@hdfcbank.com",
      status: "active" as const,
    },
    {
      title: "React Developer",
      companyName: "Infosys",
      category: "IT" as const,
      location: "Pune",
      type: "Full-time" as const,
      salary: "₹10,00,000 - ₹16,00,000",
      description: "Build modern web applications using React.js. Work with designers and backend developers to deliver exceptional user experiences.",
      requirements: "3+ years React experience, TypeScript, Redux/Context API, REST APIs, Git, agile methodologies.",
      contactEmail: "jobs@infosys.com",
      status: "active" as const,
    },
    {
      title: "Registered Nurse",
      companyName: "Apollo Hospitals",
      category: "Healthcare" as const,
      location: "Chennai",
      type: "Full-time" as const,
      salary: "₹4,00,000 - ₹6,00,000",
      description: "Provide patient care in our state-of-the-art hospital. Work with a team of healthcare professionals to ensure the best outcomes for patients.",
      requirements: "B.Sc Nursing, valid nursing registration, 1+ years of experience, excellent patient care skills.",
      contactEmail: "nursing@apollohospitals.com",
      status: "active" as const,
    },
    {
      title: "Mechanical Engineer",
      companyName: "Tata Motors",
      category: "Engineering" as const,
      location: "Pune",
      type: "Full-time" as const,
      salary: "₹7,00,000 - ₹12,00,000",
      description: "Design and develop mechanical components for automotive applications. Work on innovative projects in electric vehicle development.",
      requirements: "B.Tech/M.Tech in Mechanical Engineering, CAD/CAM proficiency, 2+ years in automotive industry.",
      contactEmail: "careers@tatamotors.com",
      status: "active" as const,
    },
    {
      title: "Content Writer Intern",
      companyName: "Zomato",
      category: "Marketing" as const,
      location: "Delhi",
      type: "Internship" as const,
      salary: "₹15,000/month",
      description: "Create engaging content for our blog, social media, and marketing campaigns. Great opportunity to learn and grow in a fast-paced environment.",
      requirements: "Currently pursuing or recently completed degree in Journalism/English/Mass Communication, excellent writing skills.",
      contactEmail: "internships@zomato.com",
      status: "active" as const,
    },
    {
      title: "Data Scientist",
      companyName: "Amazon India",
      category: "IT" as const,
      location: "Hyderabad",
      type: "Full-time" as const,
      salary: "₹20,00,000 - ₹35,00,000",
      description: "Apply machine learning and statistical techniques to solve complex business problems. Work with large datasets to derive actionable insights.",
      requirements: "MS/PhD in Computer Science/Statistics, 3+ years experience, Python/R, ML frameworks, SQL.",
      contactEmail: "jobs@amazon.in",
      status: "active" as const,
    },
    {
      title: "HR Executive",
      companyName: "Wipro",
      category: "HR" as const,
      location: "Bangalore",
      type: "Full-time" as const,
      salary: "₹5,00,000 - ₹8,00,000",
      description: "Handle recruitment, onboarding, employee relations, and HR operations. Support HR initiatives and maintain employee records.",
      requirements: "MBA in HR, 1-3 years experience, excellent communication, knowledge of labor laws.",
      contactEmail: "hr@wipro.com",
      status: "active" as const,
    },
    {
      title: "Sales Manager",
      companyName: "BYJU'S",
      category: "Sales" as const,
      location: "Mumbai",
      type: "Full-time" as const,
      salary: "₹8,00,000 - ₹15,00,000 + Incentives",
      description: "Lead a team of sales executives, achieve sales targets, and expand our customer base. Great opportunity for high performers.",
      requirements: "3+ years in B2C sales, team management experience, excellent presentation skills, willingness to travel.",
      contactEmail: "salesjobs@byjus.com",
      status: "active" as const,
    },
  ];
  
  await db.insert(jobs).values(sampleJobs);
  console.log("Database seeded successfully with", sampleJobs.length, "jobs.");
}
