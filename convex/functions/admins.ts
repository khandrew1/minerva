import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const getAdmin = query({
  args: { id: v.id("admins") },
  handler: async (ctx, { id }) => {
    const admin = await ctx.db.get("admins", id);
    if (!admin) return null;

    return { id: admin._id, user: admin };
  },
});

export const getAdmins = query({
  args: {},
  handler: async (ctx) => {
    const admins = await ctx.db.query("admins").collect();
    return await Promise.all(
      admins.map((admin) => {
        return { id: admin._id, user: admin };
      })
    );
  },
});

export const addAdmin = mutation({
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
    const id = await ctx.db.insert("admins", {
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

    const created = await ctx.db.get("admins", id);
    return { id, user: created };
  },
});

export const updateAdmin = mutation({
  args: {
    id: v.id("admins"),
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
    const admin = await ctx.db.get("admins", id);
    if (!admin) return null;
    return { id: admin._id, user: admin };
  },
});

export const deleteAdmin = mutation({
  args: { id: v.id("admins") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});
