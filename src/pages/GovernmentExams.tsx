import React, { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { GovernmentExamForm } from "../components/GovernmentExamForm";
import { GovernmentExamCard } from "../components/GovernmentExamCard";
import { SearchAndFilter } from "../components/SearchAndFilter";
import { PlusIcon, AcademicCapIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

export function GovernmentExams() {
  const [showForm, setShowForm] = useState(false);
  const [editingExam, setEditingExam] = useState(null);
  const [levelFilter, setLevelFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const governmentExams = useQuery(api.governmentExams.getGovernmentExams, {
    examLevel: levelFilter === "All" ? undefined : levelFilter,
    search: searchQuery || undefined,
  });

  const deleteGovernmentExam = useMutation(api.governmentExams.deleteGovernmentExam);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this government exam?")) {
      try {
        await deleteGovernmentExam({ id: id as Id<"governmentExams"> });
        toast.success("Government exam deleted successfully");
      } catch (error) {
        toast.error("Failed to delete government exam");
      }
    }
  };

  const handleEdit = (exam: any) => {
    setEditingExam(exam);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingExam(null);
  };

  const levelOptions = ["All", "Prelims", "Mains", "Interview", "Final"];

  if (governmentExams === undefined) {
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Government Exams</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Track your government job applications and exam progress
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Exam
        </button>
      </div>

      <SearchAndFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={levelFilter}
        onStatusChange={setLevelFilter}
        statusOptions={levelOptions}
        searchPlaceholder="Search exams..."
        filterLabel="Exam Level"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {governmentExams.map((exam) => (
          <GovernmentExamCard
            key={exam._id}
            exam={exam}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {governmentExams.length === 0 && (
        <div className="text-center py-12">
          <AcademicCapIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No government exams</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Get started by adding your first government exam.
          </p>
        </div>
      )}

      {showForm && (
        <GovernmentExamForm
          exam={editingExam}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
}
