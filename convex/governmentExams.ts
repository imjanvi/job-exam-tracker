import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get all government exams for the current user
export const getGovernmentExams = query({
  args: {
    examLevel: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    let exams;

    if (args.search) {
      exams = await ctx.db
        .query("governmentExams")
        .withSearchIndex("search_exams", (q) =>
          q.search("examName", args.search!).eq("userId", userId)
        )
        .collect();
    } else {
      exams = await ctx.db
        .query("governmentExams")
        .withIndex("by_user", (q) => q.eq("userId", userId))
        .order("desc")
        .collect();
    }

    let filteredExams = exams;
    if (args.examLevel && args.examLevel !== "All") {
      filteredExams = exams.filter((exam) => exam.examLevel === args.examLevel);
    }

    return filteredExams.sort((a, b) => new Date(b.examDate).getTime() - new Date(a.examDate).getTime());
  },
});

// Get upcoming exams (next 30 days)
export const getUpcomingExams = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const exams = await ctx.db
      .query("governmentExams")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return exams
      .filter((exam) => {
        const examDate = new Date(exam.examDate);
        return examDate >= now && examDate <= thirtyDaysFromNow;
      })
      .sort((a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime());
  },
});

// Create a new government exam
export const createGovernmentExam = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db.insert("governmentExams", {
      userId,
      ...args,
    });
  },
});

// Update a government exam
export const updateGovernmentExam = mutation({
  args: {
    id: v.id("governmentExams"),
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const { id, ...updateData } = args;
    const existing = await ctx.db.get(id);
    
    if (!existing || existing.userId !== userId) {
      throw new Error("Government exam not found or unauthorized");
    }

    return await ctx.db.patch(id, updateData);
  },
});

// Delete a government exam
export const deleteGovernmentExam = mutation({
  args: { id: v.id("governmentExams") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const existing = await ctx.db.get(args.id);
    
    if (!existing || existing.userId !== userId) {
      throw new Error("Government exam not found or unauthorized");
    }

    return await ctx.db.delete(args.id);
  },
});

// Get government exam statistics
export const getExamStats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const exams = await ctx.db
      .query("governmentExams")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const stats = {
      total: exams.length,
      qualified: exams.filter((exam) => exam.qualificationStatus === "Qualified").length,
      notQualified: exams.filter((exam) => exam.qualificationStatus === "Not Qualified").length,
      pending: exams.filter((exam) => exam.qualificationStatus === "Pending").length,
      prelims: exams.filter((exam) => exam.examLevel === "Prelims").length,
      mains: exams.filter((exam) => exam.examLevel === "Mains").length,
      interview: exams.filter((exam) => exam.examLevel === "Interview").length,
    };

    return stats;
  },
});
