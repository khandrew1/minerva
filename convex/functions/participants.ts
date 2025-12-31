import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const getParticipant = query({
  args: { id: v.id("participants") },
  handler: async (ctx, { id }) => {
    const participant = await ctx.db.get("participants", id);
    if (!participant) return null;
    return { id: participant._id, user: participant };
  },
});

export const getParticipants = query({
  args: {},
  handler: async (ctx) => {
    const participants = await ctx.db.query("participants").collect();
    return participants.map((p) => ({ id: p._id, user: p }));
  },
});

export const addParticipant = mutation({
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
      country: v.string(),
      school: v.string(),
      grade: v.string(),
      mlh_marketing: v.boolean(),
    }),
  },
  handler: async (ctx, { user }) => {
    const id = await ctx.db.insert("participants", {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      telephone: user.telephone,
      gender: user.gender,
      shirt: user.shirt,
      discord: user.discord,
      major: user.major,
      age: user.age,
      country: user.country,
      school: user.school,
      grade: user.grade,
      mlh_marketing: user.mlh_marketing,
    });

    const created = await ctx.db.get("participants", id);
    return { id, user: created };
  },
});

export const updateParticipant = mutation({
  args: {
    id: v.id("participants"),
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
      country: v.string(),
      school: v.string(),
      grade: v.string(),
      mlh_marketing: v.boolean(),
    }),
  },
  handler: async (ctx, { id, updates }) => {
    await ctx.db.patch(id, updates);
    const participant = await ctx.db.get("participants", id);
    if (!participant) return null;
    return { id: participant._id, user: participant };
  },
});

export const deleteParticipant = mutation({
  args: { id: v.id("participants") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});
