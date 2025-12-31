import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const getSuperadmin = query({
  args: { id: v.id("superadmins") },
  handler: async (ctx, { id }) => {
    const superadmin = await ctx.db.get("superadmins", id);
    if (!superadmin) return null;
    return { id: superadmin._id, user: superadmin };
  },
});

export const getSuperadmins = query({
  args: {},
  handler: async (ctx) => {
    const list = await ctx.db.query("superadmins").collect();
    return list.map((s) => ({ id: s._id, user: s }));
  },
});

export const addSuperadmin = mutation({
  args: {
    user: v.object({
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
  },
  handler: async (ctx, { user }) => {
    const id = await ctx.db.insert("superadmins", {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      telephone: user.telephone,
      gender: user.gender,
      shirt: user.shirt,
      discord: user.discord,
      major: user.major,
      age: user.age,
      grade: user.grade,
      team: user.team,
    });

    const created = await ctx.db.get("superadmins", id);
    return { id, user: created };
  },
});

export const updateSuperadmin = mutation({
  args: {
    id: v.id("superadmins"),
    updates: v.object({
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
  },
  handler: async (ctx, { id, updates }) => {
    await ctx.db.patch(id, updates);
    const superadmin = await ctx.db.get("superadmins", id);
    if (!superadmin) return null;
    return { id: superadmin._id, user: superadmin };
  },
});

export const deleteSuperadmin = mutation({
  args: { id: v.id("superadmins") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});
