import type { Branch } from "./branch";
import type { Dentist } from "./people";

export interface ApiSession {
  dentist: Dentist;
  branch: Branch;
}

export interface Session {
  dentist: Dentist;
  branch: Branch;
}

export interface ApiLogout {
  message: string
}

export interface Logout {
  message: string
}