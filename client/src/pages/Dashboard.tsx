import { useState, useEffect } from "react";
import { useOrganizations, useProjects, useTasks, useUpdateTask } from "@/hooks/use-data";
import { useAuth } from "@/hooks/use-auth";
import { CreateOrganizationDialog } from "@/components/CreateOrganizationDialog";
import { CreateProjectDialog } from "@/components/CreateProjectDialog";
import { CreateTaskDialog } from "@/components/CreateTaskDialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  Building2, 
  Layout, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  Menu,
  CheckCircle2,
  Circle,
  Clock,
  Briefcase
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { data: organizations, isLoading: orgsLoading } = useOrganizations();
  
  // State for selected org and project
  const [selectedOrgId, setSelectedOrgId] = useState<number | undefined>();
  const [selectedProjectId, setSelectedProjectId] = useState<number | undefined>();

  // Auto-select first organization
  useEffect(() => {
    if (organizations && organizations.length > 0 && !selectedOrgId) {
      setSelectedOrgId(organizations[0].id);
    }
  }, [organizations, selectedOrgId]);

  return (
    <div className="min-h-screen bg-background flex overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-72 flex-col border-r border-white/5 bg-black/40 backdrop-blur-xl z-20">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
              <Briefcase className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">Global OS</span>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider px-2">Organizations</h3>
            <div className="space-y-1">
              {orgsLoading ? (
                <div className="h-10 bg-white/5 rounded animate-pulse" />
              ) : (
                organizations?.map((org) => (
                  <button
                    key={org.id}
                    onClick={() => {
                      setSelectedOrgId(org.id);
                      setSelectedProjectId(undefined);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      selectedOrgId === org.id 
                        ? "bg-primary/20 text-white shadow-inner border border-primary/10" 
                        : "text-muted-foreground hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <Building2 className="h-4 w-4 opacity-70" />
                    {org.name}
                  </button>
                ))
              )}
            </div>
            <CreateOrganizationDialog />
          </div>
        </div>

        <div className="mt-auto p-6 border-t border-white/5">
          <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-white/5 border border-white/5">
            <Avatar className="h-9 w-9 border border-white/10">
              <AvatarImage src={user?.profileImageUrl} />
              <AvatarFallback>{user?.firstName?.[0]}{user?.lastName?.[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate text-white">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => logout()} className="h-8 w-8 hover:bg-white/10">
              <LogOut className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-background/50 relative">
        {/* Top Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/20 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-black border-r border-white/10 p-0">
                {/* Mobile Sidebar Content - Replicated */}
                <div className="p-6 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-8">
                    <Briefcase className="h-6 w-6 text-primary" />
                    <span className="font-display font-bold text-xl">Global OS</span>
                  </div>
                  {/* ... Same org list logic ... */}
                </div>
              </SheetContent>
            </Sheet>
            <div className="relative hidden md:block w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search projects or tasks..." 
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative hover:bg-white/5">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary animate-pulse" />
            </Button>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-1 p-6 lg:p-10 overflow-auto scroll-smooth">
          {selectedOrgId ? (
            <div className="max-w-7xl mx-auto space-y-8">
              {/* Project Selection / Creation */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h1 className="text-3xl font-display font-bold text-white mb-2">Projects</h1>
                  <p className="text-muted-foreground">Manage ongoing initiatives and campaigns</p>
                </div>
                <CreateProjectDialog orgId={selectedOrgId} />
              </div>

              <ProjectList 
                orgId={selectedOrgId} 
                selectedProjectId={selectedProjectId}
                onSelectProject={setSelectedProjectId}
              />

              {selectedProjectId && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mt-12"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-display font-semibold">Tasks</h2>
                    <CreateTaskDialog projectId={selectedProjectId} />
                  </div>
                  <TaskList projectId={selectedProjectId} />
                </motion.div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Building2 className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-display font-bold mb-2">No Organization Selected</h2>
              <p className="text-muted-foreground max-w-sm">
                Select an organization from the sidebar or create a new one to get started.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function ProjectList({ 
  orgId, 
  selectedProjectId, 
  onSelectProject 
}: { 
  orgId: number, 
  selectedProjectId?: number, 
  onSelectProject: (id: number) => void 
}) {
  const { data: projects, isLoading } = useProjects(orgId);

  if (isLoading) return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{[1,2,3].map(i => <div key={i} className="h-40 bg-white/5 rounded-2xl animate-pulse" />)}</div>;
  
  if (!projects?.length) {
    return (
      <div className="glass-card p-12 rounded-2xl border-dashed border-2 border-white/10 text-center">
        <Layout className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-medium text-white">No projects yet</h3>
        <p className="text-muted-foreground">Create your first project to start tracking tasks.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <motion.div
          key={project.id}
          whileHover={{ scale: 1.02 }}
          onClick={() => onSelectProject(project.id)}
          className={cn(
            "cursor-pointer group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300",
            selectedProjectId === project.id 
              ? "bg-primary/10 border-primary/50 shadow-lg shadow-primary/10" 
              : "glass-card hover:border-white/20"
          )}
        >
          <div className="flex justify-between items-start mb-4">
            <div className={cn(
              "h-10 w-10 rounded-lg flex items-center justify-center transition-colors",
              selectedProjectId === project.id ? "bg-primary text-white" : "bg-white/10 text-muted-foreground group-hover:text-white"
            )}>
              <Layout className="h-5 w-5" />
            </div>
            <span className={cn(
              "px-2.5 py-1 rounded-full text-xs font-medium border",
              project.status === 'active' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-muted-foreground border-white/10"
            )}>
              {project.status}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{project.description || "No description provided."}</p>
        </motion.div>
      ))}
    </div>
  );
}

function TaskList({ projectId }: { projectId: number }) {
  const { data: tasks, isLoading } = useTasks(projectId);
  const { mutate: updateTask } = useUpdateTask();

  if (isLoading) return <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-16 bg-white/5 rounded-xl animate-pulse" />)}</div>;

  if (!tasks?.length) {
    return (
      <div className="text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-xl">
        <p>No tasks created yet. Add one above!</p>
      </div>
    );
  }

  const toggleStatus = (task: any) => {
    const newStatus = task.status === 'done' ? 'todo' : 'done';
    updateTask({ id: task.id, projectId, updates: { status: newStatus } });
  };

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="group flex items-center gap-4 p-4 rounded-xl glass-card border border-white/5 hover:border-white/10 transition-colors"
          >
            <button 
              onClick={() => toggleStatus(task)}
              className="flex-shrink-0 text-muted-foreground hover:text-primary transition-colors"
            >
              {task.status === 'done' ? (
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
              ) : (
                <Circle className="h-6 w-6" />
              )}
            </button>
            
            <div className="flex-1 min-w-0">
              <h4 className={cn(
                "text-base font-medium truncate transition-all",
                task.status === 'done' ? "text-muted-foreground line-through decoration-white/20" : "text-white"
              )}>
                {task.title}
              </h4>
              {task.description && (
                <p className="text-sm text-muted-foreground truncate">{task.description}</p>
              )}
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
               {/* Add more actions here if needed */}
               <span className="text-xs text-muted-foreground font-mono">
                 {new Date(task.createdAt).toLocaleDateString()}
               </span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
