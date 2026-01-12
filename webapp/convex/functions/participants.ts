import { query, mutation } from "../_generated/server";
import { v } from "convex/values";
import * as Posthog from "../../lib/posthog";
import * as Email from "../../lib/email";
import {
  countries,
  genders,
  grades,
  majors,
  schools,
  shirts,
  ages,
} from "../schema";

export const getbyid = query({
  args: { id: v.id("participants") },
  handler: async (ctx, { id }) => {
    const participant = await ctx.db.get("participants", id);
    if (!participant) return null;
    return { id: participant._id, user: participant };
  },
});

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("participants").collect();
  },
});

export const add = mutation({
  args: {
    user: v.object({
      firstname: v.string(),
      lastname: v.string(),
      email: v.string(),
      telephone: v.string(),
      gender: genders,
      shirt: shirts,
      discord: v.string(),
      major: majors,
      age: ages,
      country: countries,
      school: schools,
      grade: grades,
      mlh_marketing: v.boolean(),
    }),
  },
  handler: async (ctx, { user }) => {
    const id = await ctx.db.insert("participants", {
      firstname: user.firstname,
      lastname: user.lastname,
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
      status: "PENDING",
    });

    const created = await ctx.db.get("participants", id);
    if (!created) throw new Error("Failed to create participant");
    Posthog.pending("participant", user);

    await Email.send("participant", "CONFIRMATION", created);

    return { id, user: created };
  },
});

export const update = mutation({
  args: {
    id: v.id("participants"),
    updates: v.object({
      firstname: v.string(),
      lastname: v.string(),
      email: v.string(),
      telephone: v.string(),
      gender: genders,
      shirt: shirts,
      discord: v.string(),
      major: majors,
      age: ages,
      country: countries,
      school: schools,
      grade: grades,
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

export const remove = mutation({
  args: { id: v.id("participants") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});

export const deleteMany = mutation({
  args: { ids: v.array(v.id("participants")) },
  handler: async (ctx, { ids }) => {
    for (const id of ids) {
      await ctx.db.delete(id);
    }
    return { success: true };
  },
});

export const setStatus = mutation({
  args: {
    id: v.id("participants"),
    status: v.union(
      v.literal("PENDING"),
      v.literal("ACCEPTED"),
      v.literal("REJECTED")
    ),
  },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { status });
    const participant = await ctx.db.get("participants", id);
    if (!participant) throw new Error("Participant not found");

    if (status === "ACCEPTED") {
      Posthog.accepted("participant", participant);
      await Email.send("participant", "ACCEPTANCE", participant);
    } else if (status === "REJECTED") {
      Posthog.rejected("participant", participant);
      await Email.send("participant", "REJECTION", participant);
    }

    return { status: "success" };
  },
});

export const setStatusMany = mutation({
  args: {
    ids: v.array(v.id("participants")),
    status: v.union(
      v.literal("PENDING"),
      v.literal("ACCEPTED"),
      v.literal("REJECTED")
    ),
  },
  handler: async (ctx, { ids, status }) => {
    for (const id of ids) {
      await ctx.db.patch(id, { status });
      const participant = await ctx.db.get("participants", id);
      if (!participant) throw new Error(`Participant ${id} not found`);

      if (status === "ACCEPTED") {
        Posthog.accepted("participant", participant);
        await Email.send("participant", "ACCEPTANCE", participant);
      } else if (status === "REJECTED") {
        Posthog.rejected("participant", participant);
        await Email.send("participant", "REJECTION", participant);
      }
    }

    return { status: "success" };
  },
});
