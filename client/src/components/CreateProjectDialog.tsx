import { useState } from "react";
import { useCreateProject } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProjectSchema } from "@shared/schema";
import { z } from "zod";

type FormData = z.infer<typeof insertProjectSchema>;

export function CreateProjectDialog({ orgId }: { orgId: number }) {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateProject();
  
  const form = useForm<Omit<FormData, "organizationId">>({
    resolver: zodResolver(insertProjectSchema.omit({ organizationId: true })),
    defaultValues: {
      name: "",
      description: "",
      status: "active"
    }
  });

  const onSubmit = (data: Omit<FormData, "organizationId">) => {
    mutate({ orgId, data }, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25">
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-panel border-white/10 bg-black/80">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">Create Project</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Project Name</Label>
            <Input 
              {...form.register("name")}
              placeholder="Q4 Marketing Campaign"
              className="bg-white/5 border-white/10 focus:ring-primary/50"
            />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea 
              {...form.register("description")}
              placeholder="Brief description of the project goals..."
              className="bg-white/5 border-white/10 focus:ring-primary/50 min-h-[100px]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button 
              type="submit" 
              disabled={isPending}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              {isPending ? "Creating..." : "Create Project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
