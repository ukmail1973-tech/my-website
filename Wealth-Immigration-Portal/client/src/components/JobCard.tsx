import { type Job } from "@shared/schema";
import { MapPin, DollarSign, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <div className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative overflow-hidden">
      {/* Accent Top Border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/80 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
      
      <div className="mb-4">
        <h3 className="font-display font-bold text-xl text-primary mb-1 group-hover:text-blue-700 transition-colors">
          {job.title}
        </h3>
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <MapPin className="w-4 h-4" />
          {job.country}
        </div>
      </div>

      <div className="flex-grow">
        <p className="text-gray-600 text-sm line-clamp-3 mb-6">
          {job.description}
        </p>
      </div>

      <div className="mt-auto space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary bg-primary/5 p-3 rounded-lg">
          <DollarSign className="w-4 h-4 text-accent-foreground" />
          {job.salary}
        </div>
        
        <Button className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/10 group-hover:shadow-primary/20 transition-all">
          Apply Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
