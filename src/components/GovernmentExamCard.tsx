import React from "react";
import { PencilIcon, TrashIcon, CalendarIcon, TrophyIcon, BookOpenIcon } from "@heroicons/react/24/outline";

interface GovernmentExam {
  _id: string;
  examName: string;
  postName: string;
  conductingBody: string;
  applicationDate: string;
  examDate: string;
  examLevel: "Prelims" | "Mains" | "Interview" | "Final";
  admitCardStatus: "Not Released" | "Downloaded" | "Not Available";
  resultStatus: "Pending" | "Declared" | "Qualified" | "Not Qualified";
  marksObtained?: number;
  totalMarks?: number;
  cutoffMarks?: number;
  rank?: number;
  qualificationStatus: "Pending" | "Qualified" | "Not Qualified";
  preparationStatus: "Not Started" | "Ongoing" | "Completed";
  notes?: string;
}

interface GovernmentExamCardProps {
  exam: GovernmentExam;
  onEdit: (exam: GovernmentExam) => void;
  onDelete: (id: string) => void;
}

export function GovernmentExamCard({ exam, onEdit, onDelete }: GovernmentExamCardProps) {
  const getStatusColor = (status: string, type: "qualification" | "result" | "preparation" | "admitCard") => {
    switch (type) {
      case "qualification":
        switch (status) {
          case "Qualified":
            return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
          case "Not Qualified":
            return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
          case "Pending":
            return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
          default:
            return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
        }
      case "result":
        switch (status) {
          case "Declared":
            return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
          case "Qualified":
            return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
          case "Not Qualified":
            return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
          case "Pending":
            return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
          default:
            return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
        }
      case "preparation":
        switch (status) {
          case "Completed":
            return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
          case "Ongoing":
            return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
          case "Not Started":
            return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
          default:
            return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
        }
      case "admitCard":
        switch (status) {
          case "Downloaded":
            return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
          case "Not Released":
            return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
          case "Not Available":
            return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
          default:
            return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
        }
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Prelims":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Mains":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "Interview":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "Final":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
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

  const calculatePercentage = () => {
    if (exam.marksObtained && exam.totalMarks) {
      return ((exam.marksObtained / exam.totalMarks) * 100).toFixed(1);
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {exam.examName}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            {exam.postName}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {exam.conductingBody}
          </p>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(exam)}
            className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <PencilIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(exam._id)}
            className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Level</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(exam.examLevel)}`}>
            {exam.examLevel}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.qualificationStatus, "qualification")}`}>
            {exam.qualificationStatus}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <CalendarIcon className="h-4 w-4 text-gray-400 mr-1" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Exam Date</span>
          </div>
          <span className="text-sm text-gray-900 dark:text-white">
            {formatDate(exam.examDate)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <BookOpenIcon className="h-4 w-4 text-gray-400 mr-1" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Preparation</span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.preparationStatus, "preparation")}`}>
            {exam.preparationStatus}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Admit Card</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.admitCardStatus, "admitCard")}`}>
            {exam.admitCardStatus}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Result</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.resultStatus, "result")}`}>
            {exam.resultStatus}
          </span>
        </div>

        {exam.marksObtained && exam.totalMarks && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <TrophyIcon className="h-4 w-4 text-gray-400 mr-1" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Score</span>
            </div>
            <span className="text-sm text-gray-900 dark:text-white">
              {exam.marksObtained}/{exam.totalMarks} ({calculatePercentage()}%)
            </span>
          </div>
        )}

        {exam.rank && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">Rank</span>
            <span className="text-sm text-gray-900 dark:text-white font-medium">
              #{exam.rank}
            </span>
          </div>
        )}

        {exam.cutoffMarks && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">Cutoff</span>
            <span className="text-sm text-gray-900 dark:text-white">
              {exam.cutoffMarks}
            </span>
          </div>
        )}

        {exam.notes && (
          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Notes:</span> {exam.notes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
