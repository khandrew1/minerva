import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import {
  ages as Ages,
  grades as Grades,
  majors as Majors,
  teams as Teams,
} from "../data/information";
import {
  affiliations as Affiliations,
  genders as Genders,
  shirts as Shirts,
} from "../data/information";
import { countries as Countries } from "../data/countries";
import { schools as Schools } from "../data/schools";
import { statuses as Statuses } from "../data/status";

const union = <T extends readonly string[]>(values: T) =>
  v.union(...values.map(v.literal));

export const genders = union(Genders);
export const shirts = union(Shirts);
export const affiliations = union(Affiliations);
export const statuses = union(Statuses);
export const grades = union(Grades);
export const majors = union(Majors);
export const teams = union(Teams);
export const countries = union(Countries);
export const schools = union(Schools);
export const ages = union(Ages);

export default defineSchema({
  participants: defineTable({
    firstname: v.string(),
    lastname: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: Genders,
    shirt: Shirts,
    discord: v.string(),
    major: majors,
    age: Ages,
    country: countries,
    school: schools,
    grade: grades,
    mlh_marketing: v.boolean(),
    status: statuses,
  }),

  judges: defineTable({
    firstname: v.string(),
    lastname: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: Genders,
    shirt: Shirts,
    affiliation: Affiliations,
    title: v.string(),
    organization: v.string(),
    status: Statuses,
  }),

  superadmins: defineTable({
    firstname: v.string(),
    lastname: v.string(),
    email: v.string(),
    telephone: v.string(),
    gender: Genders,
    shirt: Shirts,
    discord: v.string(),
    major: majors,
    age: Ages,
    grade: grades,
    team: Teams,
    status: Statuses,
    authId: v.string(),
  }),

  volunteers: defineTable({
    firstname: v.string(),
    lastname: v.string(),
    email: v.string(),
    telephone: v.string(),
    discord: v.string(),
    gender: Genders,
    shirt: Shirts,
    terms: v.boolean(),
    status: Statuses,
  }),
});
