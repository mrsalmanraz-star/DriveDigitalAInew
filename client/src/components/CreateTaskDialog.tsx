import { useState } from "react";
import { useCreateTask } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTaskSchema } from "@shared/schema";
import { z } from "zod";

type FormData = z.infer<typeof insertTaskSchema>;

export function CreateTaskDialog({ projectId }: { projectId: number }) {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateTask();
  
  const form = useForm<Omit<FormData, "projectId">>({
    resolver: zodResolver(insertTaskSchema.omit({ projectId: true })),
    defaultValues: {
      title: "",
      description: "",
      status: "todo"
    }
  });

  const onSubmit = (data: Omit<FormData, "projectId">) => {
    mutate({ projectId, data }, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5">
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-panel border-white/10 bg-black/80">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">Add New Task</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Task Title</Label>
            <Input 
              {...form.register("title")}
              placeholder="Review design mocks"
              className="bg-white/5 border-white/10 focus:ring-primary/50"
            />
            {form.formState.errors.title && (
              <p className="text-xs text-destructive">{form.formState.errors.title.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label>Description</Label>
            <Input 
              {...form.register("description")}
              placeholder="Details about the task..."
              className="bg-white/5 border-white/10 focus:ring-primary/50"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button 
              type="submit" 
              disabled={isPending}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              {isPending ? "Adding..." : "Add Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
