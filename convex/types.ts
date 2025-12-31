export type ID = string;

export interface User {
  _id: ID;
  first_name: string;
  last_name: string;
  email: string;
  telephone: string;
  gender: string;
  shirt: string;
}

export type Admin = User & {
  discord: string;
  major: string;
  age: number;
  grade: string;
  team: string;
};

export type Participant = User & {
  discord: string;
  major: string;
  age: number;
  country: string;
  school: string;
  grade: string;
  mlh_marketing: boolean;
};

export type Judge = User & {
  affiliation: string;
  title: string;
  organization: string;
};

export type Superadmin = User & {
  discord: string;
  major: string;
  age: number;
  grade: string;
  team: string;
};
