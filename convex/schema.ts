import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  admins: defineTable({
    firstname: v.string(),
    lastname: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: v.string(),
    shirt: v.string(),
    discord: v.string(),
    major: v.string(),
    age: v.number(),
    grade: v.string(),
    team: v.string(),
    status: v.string(),
  }),

  participants: defineTable({
    firstname: v.string(),
    lastname: v.string(),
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
    status: v.string(),
  }),

  judges: defineTable({
    firstname: v.string(),
    lastname: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: v.string(),
    shirt: v.string(),
    affiliation: v.string(),
    title: v.string(),
    organization: v.string(),
    status: v.string(),
  }),

  superadmins: defineTable({
    firstname: v.string(),
    lastname: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: v.string(),
    shirt: v.string(),
    discord: v.string(),
    major: v.string(),
    age: v.number(),
    grade: v.string(),
    team: v.string(),
    status: v.string(),
  }),
});
