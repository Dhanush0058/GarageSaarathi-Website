import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  jobCards: defineTable({
    jobNumber: v.string(),
    vehicleReg: v.string(),
    vehicleModel: v.string(),
    customerName: v.string(),
    customerPhone: v.string(),
    serviceType: v.string(),
    mechanicName: v.string(),
    status: v.union(
      v.literal("Queued"),
      v.literal("In Progress"),
      v.literal("Quality Check"),
      v.literal("Ready"),
      v.literal("Delivered")
    ),
    estimatedAmount: v.number(),
    branch: v.string(),
    createdAt: v.number(),
  }).index("by_status", ["status"]),

  inventoryItems: defineTable({
    sku: v.string(),
    partName: v.string(),
    category: v.string(),
    stockQty: v.number(),
    minStockAlert: v.number(),
    unitPrice: v.number(),
    gstRate: v.number(),
  }).index("by_sku", ["sku"]),

  trialLeads: defineTable({
    fullName: v.string(),
    garageName: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    workshopType: v.string(),
    city: v.string(),
    createdAt: v.number(),
  }),
});
