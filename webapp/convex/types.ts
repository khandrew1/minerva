import {
  shirts,
  genders,
  grades,
  ages,
  majors,
  teams,
  affiliations,
} from "../data/information";
import { countries } from "../data/countries";
import { schools } from "../data/schools";

export type ID = string;

export type Shirt = (typeof shirts)[number];
export type Gender = (typeof genders)[number];
export type Grade = (typeof grades)[number];
export type Age = (typeof ages)[number];
export type Major = (typeof majors)[number];
export type Team = (typeof teams)[number];
export type Affiliation = (typeof affiliations)[number];
export type Country = (typeof countries)[number];
export type School = (typeof schools)[number];

export interface User {
  _id: ID;
  firstname: string;
  lastname: string;
  email: string;
  telephone: string;
  gender: Gender;
  shirt: Shirt;
}

export type Admin = User & {
  discord: string;
  major: Major;
  age: Age;
  grade: Grade;
  team: Team;
};

export type Participant = User & {
  discord: string;
  major: Major;
  age: Age;
  country: Country;
  school: School;
  grade: Grade;
  mlh_marketing: boolean;
};

export type Judge = User & {
  affiliation: Affiliation;
  title: string;
  organization: string;
};

export type Superadmin = User & {
  discord: string;
  major: Major;
  age: Age;
  grade: Grade;
  team: Team;
  authId: string;
};

export type Assistant = User & {};
