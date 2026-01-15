import React, { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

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

interface GovernmentExamFormProps {
  exam?: GovernmentExam | null;
  onClose: () => void;
}

export function GovernmentExamForm({ exam, onClose }: GovernmentExamFormProps) {
  const [formData, setFormData] = useState({
    examName: "",
    postName: "",
    conductingBody: "",
    applicationDate: "",
    examDate: "",
    examLevel: "Prelims" as "Prelims" | "Mains" | "Interview" | "Final",
    admitCardStatus: "Not Released" as "Not Released" | "Downloaded" | "Not Available",
    resultStatus: "Pending" as "Pending" | "Declared" | "Qualified" | "Not Qualified",
    marksObtained: "",
    totalMarks: "",
    cutoffMarks: "",
    rank: "",
    qualificationStatus: "Pending" as "Pending" | "Qualified" | "Not Qualified",
    preparationStatus: "Not Started" as "Not Started" | "Ongoing" | "Completed",
    notes: "",
  });

  const createGovernmentExam = useMutation(api.governmentExams.createGovernmentExam);
  const updateGovernmentExam = useMutation(api.governmentExams.updateGovernmentExam);

  useEffect(() => {
    if (exam) {
      setFormData({
        examName: exam.examName,
        postName: exam.postName,
        conductingBody: exam.conductingBody,
        applicationDate: exam.applicationDate,
        examDate: exam.examDate,
        examLevel: exam.examLevel,
        admitCardStatus: exam.admitCardStatus,
        resultStatus: exam.resultStatus,
        marksObtained: exam.marksObtained?.toString() || "",
        totalMarks: exam.totalMarks?.toString() || "",
        cutoffMarks: exam.cutoffMarks?.toString() || "",
        rank: exam.rank?.toString() || "",
        qualificationStatus: exam.qualificationStatus,
        preparationStatus: exam.preparationStatus,
        notes: exam.notes || "",
      });
    } else {
      // Set default application date to today
      const today = new Date().toISOString().split('T')[0];
      setFormData(prev => ({ ...prev, applicationDate: today }));
    }
  }, [exam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const submitData = {
        examName: formData.examName,
        postName: formData.postName,
        conductingBody: formData.conductingBody,
        applicationDate: formData.applicationDate,
        examDate: formData.examDate,
        examLevel: formData.examLevel,
        admitCardStatus: formData.admitCardStatus,
        resultStatus: formData.resultStatus,
        marksObtained: formData.marksObtained ? Number(formData.marksObtained) : undefined,
        totalMarks: formData.totalMarks ? Number(formData.totalMarks) : undefined,
        cutoffMarks: formData.cutoffMarks ? Number(formData.cutoffMarks) : undefined,
        rank: formData.rank ? Number(formData.rank) : undefined,
        qualificationStatus: formData.qualificationStatus,
        preparationStatus: formData.preparationStatus,
        notes: formData.notes || undefined,
      };

      if (exam) {
        await updateGovernmentExam({
          id: exam._id as Id<"governmentExams">,
          ...submitData,
        });
        toast.success("Government exam updated successfully");
      } else {
        await createGovernmentExam(submitData);
        toast.success("Government exam created successfully");
      }
      
      onClose();
    } catch (error) {
      toast.error("Failed to save government exam");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {exam ? "Edit Government Exam" : "Add Government Exam"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Exam Name *
              </label>
              <input
                type="text"
                name="examName"
                value={formData.examName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Post Name *
              </label>
              <input
                type="text"
                name="postName"
                value={formData.postName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Conducting Body *
              </label>
              <input
                type="text"
                name="conductingBody"
                value={formData.conductingBody}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Exam Level *
              </label>
              <select
                name="examLevel"
                value={formData.examLevel}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Prelims">Prelims</option>
                <option value="Mains">Mains</option>
                <option value="Interview">Interview</option>
                <option value="Final">Final</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Application Date *
              </label>
              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Exam Date *
              </label>
              <input
                type="date"
                name="examDate"
                value={formData.examDate}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Preparation Status
              </label>
              <select
                name="preparationStatus"
                value={formData.preparationStatus}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Not Started">Not Started</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Admit Card Status
              </label>
              <select
                name="admitCardStatus"
                value={formData.admitCardStatus}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Not Released">Not Released</option>
                <option value="Downloaded">Downloaded</option>
                <option value="Not Available">Not Available</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Result Status
              </label>
              <select
                name="resultStatus"
                value={formData.resultStatus}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Pending">Pending</option>
                <option value="Declared">Declared</option>
                <option value="Qualified">Qualified</option>
                <option value="Not Qualified">Not Qualified</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Qualification Status
              </label>
              <select
                name="qualificationStatus"
                value={formData.qualificationStatus}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Pending">Pending</option>
                <option value="Qualified">Qualified</option>
                <option value="Not Qualified">Not Qualified</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Marks Obtained
              </label>
              <input
                type="number"
                name="marksObtained"
                value={formData.marksObtained}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Total Marks
              </label>
              <input
                type="number"
                name="totalMarks"
                value={formData.totalMarks}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Cutoff Marks
              </label>
              <input
                type="number"
                name="cutoffMarks"
                value={formData.cutoffMarks}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Rank
              </label>
              <input
                type="number"
                name="rank"
                value={formData.rank}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Add any additional notes about this exam..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
            >
              {exam ? "Update" : "Create"} Exam
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
