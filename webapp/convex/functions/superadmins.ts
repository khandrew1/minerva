import { query, mutation } from "../_generated/server";
import { v } from "convex/values";
import * as Posthog from "../../lib/posthog";
import * as Email from "../../lib/email";

export const getbyid = query({
  args: { id: v.id("superadmins") },
  handler: async (ctx, { id }) => {
    const superadmin = await ctx.db.get("superadmins", id);
    if (!superadmin) return null;
    return { id: superadmin._id, user: superadmin };
  },
});

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("superadmins").collect();
  },
});

export const add = mutation({
  args: {
    user: v.object({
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
      authId: v.string(),
    }),
  },
  handler: async (ctx, { user }) => {
    const id = await ctx.db.insert("superadmins", {
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      telephone: user.telephone,
      gender: user.gender,
      shirt: user.shirt,
      discord: user.discord,
      major: user.major,
      age: user.age,
      grade: user.grade,
      team: user.team,
      status: "PENDING",
      authId: user.authId,
    });

    const created = await ctx.db.get("superadmins", id);
    Posthog.pending("superadmin", user);

    await Email.send("superadmin", "CONFIRMATION", created);

    return { id, user: created };
  },
});

export const update = mutation({
  args: {
    id: v.id("superadmins"),
    updates: v.object({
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
    }),
  },
  handler: async (ctx, { id, updates }) => {
    await ctx.db.patch(id, updates);
    const superadmin = await ctx.db.get("superadmins", id);
    if (!superadmin) return null;
    return { id: superadmin._id, user: superadmin };
  },
});

export const remove = mutation({
  args: { id: v.id("superadmins") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});

export const deleteMany = mutation({
  args: { ids: v.array(v.id("superadmins")) },
  handler: async (ctx, { ids }) => {
    for (const id of ids) {
      await ctx.db.delete(id);
    }
    return { success: true };
  },
});

export const setStatus = mutation({
  args: {
    id: v.id("superadmins"),
    status: v.union(
      v.literal("PENDING"),
      v.literal("ACCEPTED"),
      v.literal("REJECTED")
    ),
  },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { status });
    const superadmin = await ctx.db.get("superadmins", id);

    if (status === "ACCEPTED") {
      Posthog.accepted("superadmin", superadmin);
      await Email.send("superadmin", "ACCEPTANCE", superadmin);
    } else if (status === "REJECTED") {
      Posthog.rejected("superadmin", superadmin);
      await Email.send("superadmin", "REJECTION", superadmin);
    }

    return { status: "success" };
  },
});

export const setStatusMany = mutation({
  args: {
    ids: v.array(v.id("superadmins")),
    status: v.union(
      v.literal("PENDING"),
      v.literal("ACCEPTED"),
      v.literal("REJECTED")
    ),
  },
  handler: async (ctx, { ids, status }) => {
    for (const id of ids) {
      await ctx.db.patch(id, { status });
      const superadmin = await ctx.db.get("superadmins", id);

      if (status === "ACCEPTED") {
        Posthog.accepted("superadmin", superadmin);
        await Email.send("superadmin", "ACCEPTANCE", superadmin);
      } else if (status === "REJECTED") {
        Posthog.rejected("superadmin", superadmin);
        await Email.send("superadmin", "REJECTION", superadmin);
      }
    }

    return { status: "success" };
  },
});
