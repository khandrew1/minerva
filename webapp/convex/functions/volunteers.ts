import { query, mutation } from "../_generated/server";
import { v } from "convex/values";
import * as Posthog from "../../lib/posthog";
import * as Email from "../../lib/email";
import { genders, shirts } from "../schema";

export const getbyid = query({
  args: { id: v.id("volunteers") },
  handler: async (ctx, { id }) => {
    const volunteer = await ctx.db.get("volunteers", id);
    if (!volunteer) return null;
    return { id: volunteer._id, user: volunteer };
  },
});

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("volunteers").collect();
  },
});

export const add = mutation({
  args: {
    user: v.object({
      firstname: v.string(),
      lastname: v.string(),
      email: v.string(),
      telephone: v.string(),
      discord: v.string(),
      gender: genders,
      shirt: shirts,
      terms: v.boolean(),
    }),
  },
  handler: async (ctx, { user }) => {
    const id = await ctx.db.insert("volunteers", {
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      telephone: user.telephone,
      discord: user.discord,
      gender: user.gender,
      shirt: user.shirt,
      terms: user.terms,
      status: "PENDING",
    });

    const created = await ctx.db.get("volunteers", id);
    if (!created) throw new Error("Failed to create volunteer");
    Posthog.pending("volunteer", user);

    await Email.send("volunteer", "CONFIRMATION", created);

    return { id, user: created };
  },
});

export const update = mutation({
  args: {
    id: v.id("volunteers"),
    updates: v.object({
      firstname: v.string(),
      lastname: v.string(),
      email: v.string(),
      telephone: v.string(),
      discord: v.string(),
      gender: genders,
      shirt: shirts,
      terms: v.boolean(),
    }),
  },
  handler: async (ctx, { id, updates }) => {
    await ctx.db.patch(id, updates);
    const volunteer = await ctx.db.get("volunteers", id);
    if (!volunteer) return null;
    return { id: volunteer._id, user: volunteer };
  },
});

export const remove = mutation({
  args: { id: v.id("volunteers") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});

export const deleteMany = mutation({
  args: { ids: v.array(v.id("volunteers")) },
  handler: async (ctx, { ids }) => {
    for (const id of ids) {
      await ctx.db.delete(id);
    }
    return { success: true };
  },
});

export const setStatus = mutation({
  args: {
    id: v.id("volunteers"),
    status: v.union(
      v.literal("PENDING"),
      v.literal("ACCEPTED"),
      v.literal("REJECTED")
    ),
  },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { status });
    const volunteer = await ctx.db.get("volunteers", id);
    if (!volunteer) throw new Error("Volunteer not found");

    if (status === "ACCEPTED") {
      Posthog.accepted("volunteer", volunteer);
      await Email.send("volunteer", "ACCEPTANCE", volunteer);
    } else if (status === "REJECTED") {
      Posthog.rejected("volunteer", volunteer);
      await Email.send("volunteer", "REJECTION", volunteer);
    }

    return { status: "success" };
  },
});

export const setStatusMany = mutation({
  args: {
    ids: v.array(v.id("volunteers")),
    status: v.union(
      v.literal("PENDING"),
      v.literal("ACCEPTED"),
      v.literal("REJECTED")
    ),
  },
  handler: async (ctx, { ids, status }) => {
    for (const id of ids) {
      await ctx.db.patch(id, { status });
      const volunteer = await ctx.db.get("volunteers", id);
      if (!volunteer) throw new Error(`Volunteer ${id} not found`);

      if (status === "ACCEPTED") {
        Posthog.accepted("volunteer", volunteer);
        await Email.send("volunteer", "ACCEPTANCE", volunteer);
      } else if (status === "REJECTED") {
        Posthog.rejected("volunteer", volunteer);
        await Email.send("volunteer", "REJECTION", volunteer);
      }
    }

    return { status: "success" };
  },
});
