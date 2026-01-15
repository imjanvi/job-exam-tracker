import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get all job applications for the current user
export const getJobApplications = query({
  args: {
    status: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    let applications;

    if (args.search) {
      applications = await ctx.db
        .query("jobApplications")
        .withSearchIndex("search_jobs", (q) =>
          q.search("companyName", args.search!).eq("userId", userId)
        )
        .collect();
    } else {
      applications = await ctx.db
        .query("jobApplications")
        .withIndex("by_user", (q) => q.eq("userId", userId))
        .order("desc")
        .collect();
    }

    if (args.status && args.status !== "All") {
      return applications.filter((app) => app.status === args.status);
    }

    return applications.sort((a, b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime());
  },
});

// Create a new job application
export const createJobApplication = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db.insert("jobApplications", {
      userId,
      ...args,
    });
  },
});

// Update a job application
export const updateJobApplication = mutation({
  args: {
    id: v.id("jobApplications"),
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const { id, ...updateData } = args;
    const existing = await ctx.db.get(id);
    
    if (!existing || existing.userId !== userId) {
      throw new Error("Job application not found or unauthorized");
    }

    return await ctx.db.patch(id, updateData);
  },
});

// Delete a job application
export const deleteJobApplication = mutation({
  args: { id: v.id("jobApplications") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const existing = await ctx.db.get(args.id);
    
    if (!existing || existing.userId !== userId) {
      throw new Error("Job application not found or unauthorized");
    }

    return await ctx.db.delete(args.id);
  },
});

// Get job application statistics
export const getJobStats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const applications = await ctx.db
      .query("jobApplications")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const stats = {
      total: applications.length,
      applied: applications.filter((app) => app.status === "Applied").length,
      interview: applications.filter((app) => app.status === "Interview").length,
      offer: applications.filter((app) => app.status === "Offer").length,
      rejected: applications.filter((app) => app.status === "Rejected").length,
    };

    return stats;
  },
});
