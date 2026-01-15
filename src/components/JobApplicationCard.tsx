import React from "react";
import { PencilIcon, TrashIcon, CalendarIcon, MapPinIcon, CurrencyDollarIcon } from "@heroicons/react/24/outline";

interface JobApplication {
  _id: string;
  companyName: string;
  role: string;
  applicationDate: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
  interviewDate?: string;
  notes?: string;
  followUpDate?: string;
  salary?: string;
  location?: string;
}

interface JobApplicationCardProps {
  job: JobApplication;
  onEdit: (job: JobApplication) => void;
  onDelete: (id: string) => void;
}

export function JobApplicationCard({ job, onEdit, onDelete }: JobApplicationCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Interview":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Offer":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {job.role}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            {job.companyName}
          </p>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(job)}
            className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <PencilIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(job._id)}
            className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
            {job.status}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Applied</span>
          <span className="text-sm text-gray-900 dark:text-white">
            {formatDate(job.applicationDate)}
          </span>
        </div>

        {job.interviewDate && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <CalendarIcon className="h-4 w-4 text-gray-400 mr-1" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Interview</span>
            </div>
            <span className="text-sm text-gray-900 dark:text-white">
              {formatDate(job.interviewDate)}
            </span>
          </div>
        )}

        {job.followUpDate && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <CalendarIcon className="h-4 w-4 text-gray-400 mr-1" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Follow-up</span>
            </div>
            <span className="text-sm text-gray-900 dark:text-white">
              {formatDate(job.followUpDate)}
            </span>
          </div>
        )}

        {job.location && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <MapPinIcon className="h-4 w-4 text-gray-400 mr-1" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Location</span>
            </div>
            <span className="text-sm text-gray-900 dark:text-white">
              {job.location}
            </span>
          </div>
        )}

        {job.salary && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <CurrencyDollarIcon className="h-4 w-4 text-gray-400 mr-1" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Salary</span>
            </div>
            <span className="text-sm text-gray-900 dark:text-white">
              {job.salary}
            </span>
          </div>
        )}

        {job.notes && (
          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Notes:</span> {job.notes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
