import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const getJudge = query({
  args: { id: v.id("judge") },
  handler: async (ctx, { id }) => {
    const judge = await ctx.db.get("judge", id);
    if (!judge) return null;
    return { id: judge._id, user: judge };
  },
});

export const getJudges = query({
  args: {},
  handler: async (ctx) => {
    const judges = await ctx.db.query("judge").collect();
    return judges.map((judge) => ({ id: judge._id, user: judge }));
  },
});

export const addJudge = mutation({
  args: {
    user: v.object({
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
  },
  handler: async (ctx, { user }) => {
    const id = await ctx.db.insert("judge", {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      telephone: user.telephone,
      gender: user.gender,
      shirt: user.shirt,
      affiliation: user.affiliation,
      title: user.title,
      organization: user.organization,
    });

    const created = await ctx.db.get("judge", id);
    return { id, user: created };
  },
});

export const updateJudge = mutation({
  args: {
    id: v.id("judge"),
    updates: v.object({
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
  },
  handler: async (ctx, { id, updates }) => {
    await ctx.db.patch(id, updates);
    const judge = await ctx.db.get("judge", id);
    if (!judge) return null;
    return { id: judge._id, user: judge };
  },
});

export const deleteJudge = mutation({
  args: { id: v.id("judge") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});
