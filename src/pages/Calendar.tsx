import React, { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { CalendarView } from "../components/CalendarView";
import { EventList } from "../components/EventList";

export function Calendar() {
  const [view, setView] = useState<"calendar" | "list">("calendar");
  
  const jobApplications = useQuery(api.jobApplications.getJobApplications, {});
  const governmentExams = useQuery(api.governmentExams.getGovernmentExams, {});

  if (jobApplications === undefined || governmentExams === undefined) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Combine events from both job applications and government exams
  const events = [
    ...jobApplications
      .filter(job => job.interviewDate)
      .map(job => ({
        id: job._id,
        title: `Interview: ${job.role} at ${job.companyName}`,
        date: job.interviewDate!,
        type: "interview" as const,
        status: job.status,
      })),
    ...jobApplications
      .filter(job => job.followUpDate)
      .map(job => ({
        id: `${job._id}-followup`,
        title: `Follow-up: ${job.companyName}`,
        date: job.followUpDate!,
        type: "followup" as const,
        status: job.status,
      })),
    ...governmentExams.map(exam => ({
      id: exam._id,
      title: `${exam.examName} (${exam.examLevel})`,
      date: exam.examDate,
      type: "exam" as const,
      status: exam.qualificationStatus,
      preparationStatus: exam.preparationStatus,
    })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calendar</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            View your upcoming interviews and exams
          </p>
        </div>
        
        <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
          <button
            onClick={() => setView("calendar")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === "calendar"
                ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow"
                : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            Calendar
          </button>
          <button
            onClick={() => setView("list")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === "list"
                ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow"
                : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            List
          </button>
        </div>
      </div>

      {view === "calendar" ? (
        <CalendarView events={events} />
      ) : (
        <EventList events={events} />
      )}
    </div>
  );
}
