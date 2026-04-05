import { User } from "./user";

export interface UserCardRow {
  label: string;
  value: string;
}

export interface UserCardViewModel {
  user: User;
  fullName: string;
  rows: UserCardRow[];
}