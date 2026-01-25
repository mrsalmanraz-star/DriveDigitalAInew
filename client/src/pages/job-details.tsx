import { useParams, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { MapPin, Clock, Briefcase, IndianRupee, Mail, ArrowLeft, Bookmark, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Job } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";

export default function JobDetails() {
  const params = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [coverLetter, setCoverLetter] = useState("");

  const { data: job, isLoading } = useQuery<Job>({
    queryKey: ["/api/jobs", params.id],
    queryFn: async () => {
      const res = await fetch(`/api/jobs/${params.id}`);
      if (!res.ok) throw new Error("Job not found");
      return res.json();
    },
    enabled: !!params.id,
  });

  const applyMutation = useMutation({
    mutationFn: async () => {
      return apiRequest(`/api/jobs/${params.id}/apply`, {
        method: "POST",
        body: JSON.stringify({ coverLetter }),
      });
    },
    onSuccess: () => {
      toast({ title: "Application submitted!", description: "Good luck with your application." });
      setCoverLetter("");
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const typeColors: Record<string, string> = {
    "Full-time": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "Part-time": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    "Contract": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    "Internship": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    "Remote": "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
          <Button asChild>
            <Link href="/jobs">Browse All Jobs</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Button variant="ghost" asChild className="mb-6" data-testid="button-back">
            <Link href="/jobs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Jobs
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl mb-2" data-testid="text-job-title">
                        {job.title}
                      </CardTitle>
                      <p className="text-lg text-muted-foreground" data-testid="text-company-name">
                        {job.companyName}
                      </p>
                    </div>
                    <Badge className={typeColors[job.type] || ""} variant="secondary">
                      {job.type}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="h-4 w-4" />
                      <span>{job.category}</span>
                    </div>
                    {job.salary && (
                      <div className="flex items-center gap-1">
                        <IndianRupee className="h-4 w-4" />
                        <span>{job.salary}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>
                        {job.createdAt
                          ? formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })
                          : "Recently posted"}
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">Job Description</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap" data-testid="text-description">
                      {job.description}
                    </p>
                  </div>

                  {job.requirements && (
                    <div>
                      <h3 className="font-semibold mb-3">Requirements</h3>
                      <p className="text-muted-foreground whitespace-pre-wrap" data-testid="text-requirements">
                        {job.requirements}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Apply for this Job</CardTitle>
                </CardHeader>
                <CardContent>
                  {isAuthenticated ? (
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Write a brief cover letter (optional)"
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        rows={4}
                        data-testid="textarea-cover-letter"
                      />
                      <Button
                        className="w-full"
                        onClick={() => applyMutation.mutate()}
                        disabled={applyMutation.isPending}
                        data-testid="button-apply"
                      >
                        {applyMutation.isPending ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="mr-2 h-4 w-4" />
                        )}
                        Apply Now
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-4">
                        Login to apply for this job
                      </p>
                      <Button asChild className="w-full" data-testid="button-login-to-apply">
                        <a href="/api/login">Login to Apply</a>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={`mailto:${job.contactEmail}`}
                      className="text-primary hover:underline"
                      data-testid="link-contact-email"
                    >
                      {job.contactEmail}
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
