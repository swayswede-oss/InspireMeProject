export enum UserRole {
  STUDENT = "STUDENT",
  TEACHER = "TEACHER",
  BOSS = "BOSS",
  ADMIN = "ADMIN"
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole; 
}
