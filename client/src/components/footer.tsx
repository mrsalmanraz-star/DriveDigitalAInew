import { Link } from "wouter";
import { Briefcase, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-muted border-t mt-auto" data-testid="footer">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">{siteConfig.name}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                Home
              </Link>
              <Link href="/jobs" className="text-sm text-muted-foreground hover:text-foreground">
                Find Jobs
              </Link>
              <Link href="/post-job" className="text-sm text-muted-foreground hover:text-foreground">
                Post Job
              </Link>
              <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <div className="flex flex-col gap-2">
              <Link href="/jobs?category=IT" className="text-sm text-muted-foreground hover:text-foreground">
                IT & Software
              </Link>
              <Link href="/jobs?category=Marketing" className="text-sm text-muted-foreground hover:text-foreground">
                Marketing
              </Link>
              <Link href="/jobs?category=Finance" className="text-sm text-muted-foreground hover:text-foreground">
                Finance
              </Link>
              <Link href="/jobs?category=Healthcare" className="text-sm text-muted-foreground hover:text-foreground">
                Healthcare
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                info@example.com
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                +91 XXXX XXXXX
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
