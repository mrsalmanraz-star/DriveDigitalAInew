import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md glass-panel border-white/10">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <h1 className="text-2xl font-bold font-display text-white">404 Page Not Found</h1>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            The coordinates you requested lead to deep space. No signal detected.
          </p>
          <div className="mt-6">
             <Link href="/">
                <Button className="w-full bg-white text-black hover:bg-gray-200">
                  Return to Base
                </Button>
             </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
