import fs from 'fs';

class AutoBlog {
    constructor() {
        console.log("📝 AUTO BLOG: WRITING NEW ARTICLES...");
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
                    <body>
                        <h1>${topic}</h1>
                        <p>Finding the right service is hard. But with Job Farms Sovereign OS, it's automated...</p>
                        <a href="/book">Hire Now</a>
                    </body>
                </html>
            `;

            if (!fs.existsSync('client/public/blog')) fs.mkdirSync('client/public/blog', { recursive: true });
            fs.writeFileSync(`client/public/blog/${slug}.html`, htmlContent);
            console.log(`📝 BLOG PUBLISHED: ${slug}.html`);
        }, 10000);
    }
}

export default new AutoBlog();
