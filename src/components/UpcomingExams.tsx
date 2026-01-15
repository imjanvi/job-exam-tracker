import React from "react";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";

interface Exam {
  _id: string;
  examName: string;
  examDate: string;
  examLevel: string;
  preparationStatus: string;
}

interface UpcomingExamsProps {
  exams: Exam[];
}

export function UpcomingExams({ exams }: UpcomingExamsProps) {
  const getDaysUntilExam = (examDate: string) => {
    const today = new Date();
    const exam = new Date(examDate);
    const diffTime = exam.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getPreparationColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "text-green-600 bg-green-100 dark:text-green-300 dark:bg-green-900";
      case "Ongoing":
        return "text-yellow-600 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900";
      case "Not Started":
        return "text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-900";
      default:
        return "text-gray-600 bg-gray-100 dark:text-gray-300 dark:bg-gray-700";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="flex items-center mb-4">
        <CalendarIcon className="h-5 w-5 text-blue-600 mr-2" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Upcoming Exams (Next 30 Days)
        </h3>
      </div>

      {exams.length === 0 ? (
        <div className="text-center py-8">
          <ClockIcon className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            No upcoming exams in the next 30 days
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {exams.map((exam) => {
            const daysUntil = getDaysUntilExam(exam.examDate);
            return (
              <div
                key={exam._id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {exam.examName}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {exam.examLevel} • {new Date(exam.examDate).toLocaleDateString()}
                  </p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getPreparationColor(
                      exam.preparationStatus
                    )}`}
                  >
                    {exam.preparationStatus}
                  </span>
                  
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {daysUntil > 0 ? `${daysUntil} days` : daysUntil === 0 ? "Today" : "Past"}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {daysUntil > 0 ? "remaining" : daysUntil === 0 ? "" : "overdue"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
