import React, { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { JobApplicationForm } from "../components/JobApplicationForm";
import { JobApplicationCard } from "../components/JobApplicationCard";
import { SearchAndFilter } from "../components/SearchAndFilter";
import { PlusIcon, BriefcaseIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

export function JobApplications() {
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const jobApplications = useQuery(api.jobApplications.getJobApplications, {
    status: statusFilter === "All" ? undefined : statusFilter,
    search: searchQuery || undefined,
  });

  const deleteJobApplication = useMutation(api.jobApplications.deleteJobApplication);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this job application?")) {
      try {
        await deleteJobApplication({ id: id as Id<"jobApplications"> });
        toast.success("Job application deleted successfully");
      } catch (error) {
        toast.error("Failed to delete job application");
      }
    }
  };

  const handleEdit = (job: any) => {
    setEditingJob(job);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingJob(null);
  };

  const statusOptions = ["All", "Applied", "Interview", "Offer", "Rejected"];

  if (jobApplications === undefined) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Job Applications</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Track your private job applications and interviews
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Application
        </button>
      </div>

      <SearchAndFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        statusOptions={statusOptions}
        searchPlaceholder="Search companies..."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobApplications.map((job) => (
          <JobApplicationCard
            key={job._id}
            job={job}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {jobApplications.length === 0 && (
        <div className="text-center py-12">
          <BriefcaseIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No job applications</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Get started by adding your first job application.
          </p>
        </div>
      )}

      {showForm && (
        <JobApplicationForm
          job={editingJob}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
}
