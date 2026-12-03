import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const submitTrialLead = mutation({
  args: {
    fullName: v.string(),
    garageName: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    workshopType: v.string(),
    city: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("trialLeads", {
      ...args,
      createdAt: Date.now(),
    });
  },
});
