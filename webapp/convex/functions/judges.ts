import { query, mutation } from "../_generated/server";
import { v } from "convex/values";
import { statuses } from "../../data/status";
import * as Posthog from "../../lib/posthog";
import * as Email from "../../lib/email";
import { affiliations, genders, shirts } from "../schema";

export const getbyid = query({
  args: { id: v.id("judges") },
  handler: async (ctx, { id }) => {
    const judge = await ctx.db.get("judges", id);
    if (!judge) return null;
    return { id: judge._id, user: judge };
  },
});

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("judges").collect();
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
      affiliation: affiliations,
      title: v.string(),
      organization: v.string(),
    }),
  },
  handler: async (ctx, { user }) => {
    const id = await ctx.db.insert("judges", {
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      telephone: user.telephone,
      gender: user.gender,
      shirt: user.shirt,
      affiliation: user.affiliation,
      title: user.title,
      organization: user.organization,
      status: "PENDING",
    });

    const created = await ctx.db.get("judges", id);
    if (!created) throw new Error("Failed to create judge");
    await Email.send("judge", "CONFIRMATION", created);
    Posthog.pending("judge", user);

    return { id, user: created };
  },
});

export const update = mutation({
  args: {
    id: v.id("judges"),
    updates: v.object({
      firstname: v.string(),
      lastname: v.string(),
      email: v.string(),
      telephone: v.string(),
      gender: genders,
      shirt: shirts,
      affiliation: affiliations,
      title: v.string(),
      organization: v.string(),
    }),
  },
  handler: async (ctx, { id, updates }) => {
    await ctx.db.patch(id, updates);
    const judge = await ctx.db.get("judges", id);
    if (!judge) return null;
    return { id: judge._id, user: judge };
  },
});

export const remove = mutation({
  args: { id: v.id("judges") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
    return { success: true };
  },
});

export const deleteMany = mutation({
  args: { ids: v.array(v.id("judges")) },
  handler: async (ctx, { ids }) => {
    for (const id of ids) {
      await ctx.db.delete(id);
    }
    return { success: true };
  },
});

export const setStatus = mutation({
  args: {
    id: v.id("judges"),
    status: v.union(...statuses.map((s) => v.literal(s))),
  },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { status });
    const judge = await ctx.db.get("judges", id);
    if (!judge) throw new Error("Judge not found");

    if (status === "ACCEPTED") {
      Posthog.accepted("judge", judge);
      await Email.send("judge", "ACCEPTANCE", judge);
    } else if (status === "REJECTED") {
      Posthog.rejected("judge", judge);
      await Email.send("judge", "REJECTION", judge);
    }

    return { status: "success" };
  },
});

export const setStatusMany = mutation({
  args: {
    ids: v.array(v.id("judges")),
    status: v.union(...statuses.map((s) => v.literal(s))),
  },
  handler: async (ctx, { ids, status }) => {
    for (const id of ids) {
      await ctx.db.patch(id, { status });
      const judge = await ctx.db.get("judges", id);
      if (!judge) throw new Error(`Judge ${id} not found`);

      if (status === "ACCEPTED") {
        Posthog.accepted("judge", judge);
        await Email.send("judge", "ACCEPTANCE", judge);
      } else if (status === "REJECTED") {
        Posthog.rejected("judge", judge);
        await Email.send("judge", "REJECTION", judge);
      }
    }

    return { status: "success" };
  },
});
