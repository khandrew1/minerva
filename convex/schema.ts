import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  admins: defineTable({
    first_name: v.string(),
    last_name: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: v.string(),
    shirt: v.string(),
    discord: v.string(),
    major: v.string(),
    age: v.number(),
    grade: v.string(),
    team: v.string(),
  }),

  participants: defineTable({
    first_name: v.string(),
    last_name: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: v.string(),
    shirt: v.string(),
    discord: v.string(),
    major: v.string(),
    age: v.number(),
    country: v.string(),
    school: v.string(),
    grade: v.string(),
    mlh_marketing: v.boolean(),
  }),

  judges: defineTable({
    first_name: v.string(),
    last_name: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: v.string(),
    shirt: v.string(),
    affiliation: v.string(),
    title: v.string(),
    organization: v.string(),
  }),

  superadmins: defineTable({
    first_name: v.string(),
    last_name: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: v.string(),
    shirt: v.string(),
    discord: v.string(),
    major: v.string(),
    age: v.number(),
    grade: v.string(),
    team: v.string(),
  }),
});
