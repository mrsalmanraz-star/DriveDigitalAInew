import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, Briefcase, Building2, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { JobCard } from "@/components/job-card";
import type { Job } from "@shared/schema";
import { Link } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  const { data: stats } = useQuery<{ totalJobs: number; totalCompanies: number; totalCandidates: number }>({
    queryKey: ["/api/stats"],
  });

  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
    queryFn: async () => {
      const res = await fetch("/api/jobs?limit=6");
      if (!res.ok) throw new Error("Failed to fetch jobs");
      return res.json();
    },
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchKeyword) params.set("search", searchKeyword);
    if (searchLocation) params.set("location", searchLocation);
    setLocation(`/jobs?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-primary/5 py-20" data-testid="section-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-hero-title">
              Find Your Dream Job in India
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Connect with top employers and discover thousands of job opportunities across India
            </p>

            {/* Search Box */}
            <div className="flex flex-col md:flex-row gap-3 max-w-2xl mx-auto mb-8">
              <Input
                placeholder="Job title, keywords, or company"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="h-12"
                data-testid="input-search-keyword"
              />
              <Input
                placeholder="City or location"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="h-12 md:w-48"
                data-testid="input-search-location"
              />
              <Button size="lg" onClick={handleSearch} className="h-12 px-8" data-testid="button-search">
                <Search className="mr-2 h-4 w-4" />
                Search Jobs
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <Card className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold" data-testid="text-total-jobs">
                    {stats?.totalJobs || 0}
                  </p>
                  <p className="text-xs text-muted-foreground">Active Jobs</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold" data-testid="text-total-companies">
                    {stats?.totalCompanies || 0}
                  </p>
                  <p className="text-xs text-muted-foreground">Companies</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold" data-testid="text-total-candidates">
                    {stats?.totalCandidates || 0}
                  </p>
                  <p className="text-xs text-muted-foreground">Job Seekers</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Jobs Section */}
      <section className="py-16" data-testid="section-jobs">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Latest Job Openings</h2>
            <Button variant="outline" asChild data-testid="button-view-all-jobs">
              <Link href="/jobs">
                View All Jobs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-muted rounded w-3/4 mb-4" />
                    <div className="h-4 bg-muted rounded w-1/2 mb-4" />
                    <div className="h-4 bg-muted rounded w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs?.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50" data-testid="section-features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Why Choose JobFarms India?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              India's leading professional job portal connecting talented professionals with leading companies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "verified", title: "Verified Employers", desc: "All employers are verified for authenticity" },
              { icon: "industry", title: "Wide Range of Industries", desc: "Jobs across IT, Finance, Healthcare & more" },
              { icon: "easy", title: "Easy Application", desc: "Apply to jobs with just one click" },
              { icon: "notify", title: "Real-time Notifications", desc: "Get alerts for matching job opportunities" },
            ].map((feature, i) => (
              <Card key={i} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
