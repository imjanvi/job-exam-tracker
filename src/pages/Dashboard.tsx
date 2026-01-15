import React from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { StatsCard } from "../components/StatsCard";
import { ChartContainer } from "../components/ChartContainer";
import { UpcomingExams } from "../components/UpcomingExams";
import {
  BriefcaseIcon,
  AcademicCapIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

export function Dashboard() {
  const jobStats = useQuery(api.jobApplications.getJobStats);
  const examStats = useQuery(api.governmentExams.getExamStats);
  const upcomingExams = useQuery(api.governmentExams.getUpcomingExams);

  if (jobStats === undefined || examStats === undefined) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const jobSuccessRate = jobStats.total > 0 ? ((jobStats.offer / jobStats.total) * 100).toFixed(1) : "0";
  const examSuccessRate = examStats.total > 0 ? ((examStats.qualified / examStats.total) * 100).toFixed(1) : "0";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Overview of your job applications and government exams
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Job Applications"
          value={jobStats.total}
          icon={BriefcaseIcon}
          color="blue"
          subtitle={`${jobSuccessRate}% success rate`}
        />
        <StatsCard
          title="Job Offers"
          value={jobStats.offer}
          icon={CheckCircleIcon}
          color="green"
          subtitle={`${jobStats.interview} interviews`}
        />
        <StatsCard
          title="Government Exams"
          value={examStats.total}
          icon={AcademicCapIcon}
          color="purple"
          subtitle={`${examSuccessRate}% qualified`}
        />
        <StatsCard
          title="Qualified Exams"
          value={examStats.qualified}
          icon={CheckCircleIcon}
          color="green"
          subtitle={`${examStats.pending} pending`}
        />
      </div>

      {/* Charts and Upcoming Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer
          title="Job Application Status"
          data={[
            { name: "Applied", value: jobStats.applied, color: "#3B82F6" },
            { name: "Interview", value: jobStats.interview, color: "#F59E0B" },
            { name: "Offer", value: jobStats.offer, color: "#10B981" },
            { name: "Rejected", value: jobStats.rejected, color: "#EF4444" },
          ]}
        />
        
        <ChartContainer
          title="Government Exam Status"
          data={[
            { name: "Qualified", value: examStats.qualified, color: "#10B981" },
            { name: "Not Qualified", value: examStats.notQualified, color: "#EF4444" },
            { name: "Pending", value: examStats.pending, color: "#F59E0B" },
          ]}
        />
      </div>

      {/* Upcoming Exams */}
      <UpcomingExams exams={upcomingExams || []} />
    </div>
  );
}
