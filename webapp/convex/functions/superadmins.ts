import { query, mutation } from "../_generated/server";
import { v } from "convex/values";
import * as Posthog from "../../lib/posthog";
import * as Email from "../../lib/email";
import { genders, grades, majors, shirts, teams, ages } from "../schema";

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
      gender: genders,
      shirt: shirts,
      discord: v.string(),
      major: majors,
      age: ages,
      grade: grades,
      team: teams,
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
    if (!created) throw new Error("Failed to create superadmin");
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
      gender: genders,
      shirt: shirts,
      discord: v.string(),
      major: majors,
      age: ages,
      grade: grades,
      team: teams,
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
    if (!superadmin) throw new Error("Superadmin not found");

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
      if (!superadmin) throw new Error(`Superadmin ${id} not found`);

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
