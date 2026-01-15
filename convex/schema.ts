import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // Job Applications (Private Jobs)
  jobApplications: defineTable({
    userId: v.id("users"),
    companyName: v.string(),
    role: v.string(),
    applicationDate: v.string(),
    status: v.union(
      v.literal("Applied"),
      v.literal("Interview"),
      v.literal("Offer"),
      v.literal("Rejected")
    ),
    interviewDate: v.optional(v.string()),
    notes: v.optional(v.string()),
    followUpDate: v.optional(v.string()),
    salary: v.optional(v.string()),
    location: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_status", ["userId", "status"])
    .searchIndex("search_jobs", {
      searchField: "companyName",
      filterFields: ["userId", "status"],
    }),

  // Government Jobs & Exams
  governmentExams: defineTable({
    userId: v.id("users"),
    examName: v.string(),
    postName: v.string(),
    conductingBody: v.string(),
    applicationDate: v.string(),
    examDate: v.string(),
    examLevel: v.union(
      v.literal("Prelims"),
      v.literal("Mains"),
      v.literal("Interview"),
      v.literal("Final")
    ),
    admitCardStatus: v.union(
      v.literal("Not Released"),
      v.literal("Downloaded"),
      v.literal("Not Available")
    ),
    resultStatus: v.union(
      v.literal("Pending"),
      v.literal("Declared"),
      v.literal("Qualified"),
      v.literal("Not Qualified")
    ),
    marksObtained: v.optional(v.number()),
    totalMarks: v.optional(v.number()),
    cutoffMarks: v.optional(v.number()),
    rank: v.optional(v.number()),
    qualificationStatus: v.union(
      v.literal("Pending"),
      v.literal("Qualified"),
      v.literal("Not Qualified")
    ),
    preparationStatus: v.union(
      v.literal("Not Started"),
      v.literal("Ongoing"),
      v.literal("Completed")
    ),
    notes: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_exam_date", ["userId", "examDate"])
    .index("by_user_and_status", ["userId", "qualificationStatus"])
    .searchIndex("search_exams", {
      searchField: "examName",
      filterFields: ["userId", "examLevel"],
    }),

  // User Preferences
  userPreferences: defineTable({
    userId: v.id("users"),
    theme: v.union(v.literal("light"), v.literal("dark")),
    emailNotifications: v.boolean(),
    reminderDays: v.number(),
  }).index("by_user", ["userId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
