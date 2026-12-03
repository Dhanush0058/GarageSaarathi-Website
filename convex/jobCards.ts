import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listJobCards = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("jobCards").order("desc").take(50);
  },
});

export const createJobCard = mutation({
  args: {
    vehicleReg: v.string(),
    vehicleModel: v.string(),
    customerName: v.string(),
    customerPhone: v.string(),
    serviceType: v.string(),
    mechanicName: v.string(),
    estimatedAmount: v.number(),
    branch: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const jobNumber = `Z9-${Math.floor(1000 + Math.random() * 9000)}`;
    return await ctx.db.insert("jobCards", {
      jobNumber,
      vehicleReg: args.vehicleReg.toUpperCase(),
      vehicleModel: args.vehicleModel,
      customerName: args.customerName,
      customerPhone: args.customerPhone,
      serviceType: args.serviceType,
      mechanicName: args.mechanicName,
      status: "Queued",
      estimatedAmount: args.estimatedAmount,
      branch: args.branch ?? "Main Workshop",
      createdAt: Date.now(),
    });
  },
});

export const updateJobCardStatus = mutation({
  args: {
    id: v.id("jobCards"),
    status: v.union(
      v.literal("Queued"),
      v.literal("In Progress"),
      v.literal("Quality Check"),
      v.literal("Ready"),
      v.literal("Delivered")
    ),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});
