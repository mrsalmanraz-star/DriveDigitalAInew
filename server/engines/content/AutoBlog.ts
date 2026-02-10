import { log } from "../index";
import fs from 'fs';

class AutoBlog {
    constructor() {
        log("📝 AUTO BLOG: WRITING NEW ARTICLES...", "AutoBlog");
        this.generateArticle();
    }

    generateArticle() {
        const topics = [
            "Why Verification Matters for Maids",
            "Top 5 Cooks in Mumbai",
            "How to Hire a Nanny in Delhi",
            "Driver Salary Trends 2026"
        ];

        setInterval(() => {
            const topic = topics[Math.floor(Math.random() * topics.length)];
            const slug = topic.replace(/ /g, '-').toLowerCase();
            
            const htmlContent = `
                <html>
                    <head><title>${topic} | Job Farms Blog</title></head>
                    <body style="background:#000; color:#fff; font-family:sans-serif; padding:50px;">
                        <h1>${topic}</h1>
                        <p>Finding the right service is hard. But with Job Farms Sovereign OS, it's automated...</p>
                        <a href="/" style="color:#00f3ff;">Hire Now</a>
                    </body>
                </html>
            `;

            try {
                if (!fs.existsSync('client/public/blog')) fs.mkdirSync('client/public/blog', { recursive: true });
                fs.writeFileSync(`client/public/blog/${slug}.html`, htmlContent);
                log(`📝 BLOG PUBLISHED: ${slug}.html`, "AutoBlog");
            } catch (e) {
                log(`AutoBlog Error: ${e}`, "AutoBlog");
            }
        }, 10000);
    }
}

const autoBlog = new AutoBlog();
export default autoBlog;
