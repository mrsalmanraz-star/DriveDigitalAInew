import { Link } from "wouter";
import { MapPin, Clock, Briefcase, IndianRupee } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Job } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const typeColors: Record<string, string> = {
    "Full-time": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "Part-time": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    "Contract": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    "Internship": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    "Remote": "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
  };

  return (
    <Card className="hover-elevate transition-all" data-testid={`card-job-${job.id}`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/jobs/${job.id}`}>
              <h3 className="font-semibold text-lg hover:text-primary transition-colors cursor-pointer" data-testid={`text-job-title-${job.id}`}>
                {job.title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground" data-testid={`text-company-${job.id}`}>
              {job.companyName}
            </p>
          </div>
          <Badge className={typeColors[job.type] || ""} variant="secondary" data-testid={`badge-type-${job.id}`}>
            {job.type}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pb-2">
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span data-testid={`text-location-${job.id}`}>{job.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Briefcase className="h-4 w-4" />
            <span data-testid={`text-category-${job.id}`}>{job.category}</span>
          </div>
          {job.salary && (
            <div className="flex items-center gap-1">
              <IndianRupee className="h-4 w-4" />
              <span data-testid={`text-salary-${job.id}`}>{job.salary}</span>
            </div>
          )}
        </div>

        {job.description && (
          <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
            {job.description}
          </p>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>
            {job.createdAt
              ? formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })
              : "Recently"}
          </span>
        </div>
        <Button asChild size="sm" data-testid={`button-view-job-${job.id}`}>
          <Link href={`/jobs/${job.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
