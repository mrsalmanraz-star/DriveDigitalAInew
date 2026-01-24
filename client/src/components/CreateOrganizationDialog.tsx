import { useState } from "react";
import { useCreateOrganization } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Building2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertOrganizationSchema } from "@shared/schema";
import type { InsertOrganization } from "@shared/schema";

export function CreateOrganizationDialog() {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateOrganization();
  
  const form = useForm<InsertOrganization>({
    resolver: zodResolver(insertOrganizationSchema),
    defaultValues: {
      name: "",
      slug: "",
    }
  });

  const onSubmit = (data: InsertOrganization) => {
    mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full justify-start gap-2 bg-white/5 border-white/10 hover:bg-white/10">
          <Plus className="h-4 w-4" />
          <span>New Organization</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-panel border-white/10 bg-black/80">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">Create Organization</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Organization Name</Label>
            <Input 
              {...form.register("name")}
              placeholder="Acme Corp"
              className="bg-white/5 border-white/10 focus:ring-primary/50"
            />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label>Slug (URL Identifier)</Label>
            <Input 
              {...form.register("slug")}
              placeholder="acme-corp"
              className="bg-white/5 border-white/10 focus:ring-primary/50"
            />
             {form.formState.errors.slug && (
              <p className="text-xs text-destructive">{form.formState.errors.slug.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button 
              type="submit" 
              disabled={isPending}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              {isPending ? "Creating..." : "Create Organization"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
