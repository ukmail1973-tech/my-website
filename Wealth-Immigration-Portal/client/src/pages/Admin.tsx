import { useAdminAuth } from "@/hooks/use-admin-auth";
import { useJobs, useCreateJob, useDeleteJob } from "@/hooks/use-jobs";
import { useSocialMedia, useCreateSocialMedia, useDeleteSocialMedia } from "@/hooks/use-social-media";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertJobSchema, insertSocialMediaSchema } from "@shared/schema";
import { type JobInput, type SocialMediaInput } from "@shared/routes";
import { Loader2, Plus, Trash2, LogOut, LayoutDashboard, Search, Share2 } from "lucide-react";
import { Link, Redirect } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const { admin, isLoading: isAuthLoading, logout } = useAdminAuth();
  const { data: jobs, isLoading: isJobsLoading } = useJobs();
  const { data: socialLinks, isLoading: isSocialLoading } = useSocialMedia();
  const createJobMutation = useCreateJob();
  const deleteJobMutation = useDeleteJob();
  const createSocialMutation = useCreateSocialMedia();
  const deleteSocialMutation = useDeleteSocialMedia();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSocialDialogOpen, setIsSocialDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'jobs' | 'social'>('jobs');
  const [searchTerm, setSearchTerm] = useState("");

  const form = useForm<JobInput>({
    resolver: zodResolver(insertJobSchema),
    defaultValues: {
      title: "",
      salary: "",
      country: "",
      description: "",
    },
  });

  const socialForm = useForm<SocialMediaInput>({
    resolver: zodResolver(insertSocialMediaSchema),
    defaultValues: {
      platform: "",
      url: "",
    },
  });

  if (isAuthLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!admin) {
    return <Redirect to="/admin-login" />;
  }

  const onSubmit = (data: JobInput) => {
    createJobMutation.mutate(data, {
      onSuccess: () => {
        setIsDialogOpen(false);
        form.reset();
        toast({
          title: "Job Posted",
          description: "The new job listing has been successfully created.",
        });
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
      deleteJobMutation.mutate(id, {
        onSuccess: () => {
          toast({
            title: "Job Deleted",
            description: "The job listing has been removed.",
          });
        },
      });
    }
  };

  const filteredJobs = jobs?.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.country.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-1.5 rounded-md">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h1 className="font-display font-bold text-xl text-primary">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 hidden sm:inline">
              Welcome, {admin.username}
            </span>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">View Site</Link>
            </Button>
            <Button variant="outline" size="sm" onClick={() => logout()} className="text-red-600 border-red-100 hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === 'jobs' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Job Listings
          </button>
          <button
            onClick={() => setActiveTab('social')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === 'social' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Share2 className="w-4 h-4 inline mr-2" />
            Social Media
          </button>
        </div>

        {activeTab === 'jobs' && (
        <>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold font-display text-gray-900">Job Listings</h2>
            <p className="text-gray-500">Manage your active job posts here.</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg">
                <Plus className="w-4 h-4 mr-2" />
                Post New Job
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create New Job Position</DialogTitle>
                <DialogDescription>
                  Fill in the details below to post a new job opportunity.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Job Title</label>
                  <Input 
                    {...form.register("title")} 
                    placeholder="e.g. Senior Electrician" 
                    className="focus-visible:ring-primary"
                  />
                  {form.formState.errors.title && (
                    <p className="text-red-500 text-xs">{form.formState.errors.title.message}</p>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Salary Range</label>
                    <Input 
                      {...form.register("salary")} 
                      placeholder="e.g. $2500 - $3000" 
                    />
                    {form.formState.errors.salary && (
                      <p className="text-red-500 text-xs">{form.formState.errors.salary.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Location/Country</label>
                    <Input 
                      {...form.register("country")} 
                      placeholder="e.g. UAE" 
                    />
                    {form.formState.errors.country && (
                      <p className="text-red-500 text-xs">{form.formState.errors.country.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea 
                    {...form.register("description")} 
                    placeholder="Describe the role requirements and benefits..."
                    className="min-h-[120px]"
                  />
                  {form.formState.errors.description && (
                    <p className="text-red-500 text-xs">{form.formState.errors.description.message}</p>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createJobMutation.isPending} className="bg-primary">
                    {createJobMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...
                      </>
                    ) : (
                      "Create Job"
                    )}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search & Filter */}
        <div className="bg-white p-4 rounded-t-xl border border-gray-200 border-b-0">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search jobs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-gray-50 border-gray-200"
            />
          </div>
        </div>

        {/* Jobs Table */}
        <div className="bg-white rounded-b-xl border border-gray-200 overflow-hidden shadow-sm">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className="w-[30%]">Job Title</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Posted Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isJobsLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" />
                  </TableCell>
                </TableRow>
              ) : filteredJobs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-gray-500">
                    No jobs found. Start by creating one!
                  </TableCell>
                </TableRow>
              ) : (
                filteredJobs.map((job) => (
                  <TableRow key={job.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium text-primary">{job.title}</TableCell>
                    <TableCell>{job.country}</TableCell>
                    <TableCell>{job.salary}</TableCell>
                    <TableCell className="text-gray-500 text-sm">
                      {new Date(job.createdAt!).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDelete(job.id)}
                        disabled={deleteJobMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        </>
        )}

        {activeTab === 'social' && (
        <>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold font-display text-gray-900">Social Media Links</h2>
              <p className="text-gray-500">Manage your social media accounts.</p>
            </div>
            
            <Dialog open={isSocialDialogOpen} onOpenChange={setIsSocialDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Social Link
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Add Social Media Link</DialogTitle>
                  <DialogDescription>
                    Add a new social media account link.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={socialForm.handleSubmit((data) => {
                  createSocialMutation.mutate(data, {
                    onSuccess: () => {
                      setIsSocialDialogOpen(false);
                      socialForm.reset();
                      toast({
                        title: "Link Added",
                        description: "Social media link has been successfully added.",
                      });
                    },
                    onError: (error) => {
                      toast({
                        title: "Error",
                        description: error.message,
                        variant: "destructive",
                      });
                    },
                  });
                })} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Platform</label>
                    <select 
                      {...socialForm.register("platform")}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select platform...</option>
                      <option value="facebook">Facebook</option>
                      <option value="instagram">Instagram</option>
                      <option value="x">X (Twitter)</option>
                    </select>
                    {socialForm.formState.errors.platform && (
                      <p className="text-red-500 text-xs">{socialForm.formState.errors.platform.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">URL</label>
                    <Input 
                      {...socialForm.register("url")} 
                      placeholder="https://facebook.com/yourpage" 
                    />
                    {socialForm.formState.errors.url && (
                      <p className="text-red-500 text-xs">{socialForm.formState.errors.url.message}</p>
                    )}
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsSocialDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createSocialMutation.isPending} className="bg-primary">
                      {createSocialMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Adding...
                        </>
                      ) : (
                        "Add Link"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            {isSocialLoading ? (
              <div className="p-8 text-center">
                <Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" />
              </div>
            ) : socialLinks && socialLinks.length > 0 ? (
              <div className="divide-y">
                {socialLinks.map((social) => (
                  <div key={social.id} className="p-6 flex items-center justify-between hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-900 capitalize">{social.platform}</p>
                      <p className="text-sm text-gray-600 truncate">{social.url}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      onClick={() => {
                        if (confirm("Remove this social media link?")) {
                          deleteSocialMutation.mutate(social.id, {
                            onSuccess: () => {
                              toast({
                                title: "Link Removed",
                                description: "Social media link has been deleted.",
                              });
                            },
                          });
                        }
                      }}
                      disabled={deleteSocialMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                No social media links yet. Add one to get started!
              </div>
            )}
          </div>
        </>
        )}
      </main>
    </div>
  );
}
