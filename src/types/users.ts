export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  registrationDate: string;
  lastActivity: string;
  avatar: string | null;
  loginCount?: number;
  postsCount?: number;
  commentsCount?: number;
}
export type UserRole = "admin" | "user" | "moderator" | "";
export type UserStatus = "active" | "inactive";
export interface NewUserType {
  name: string;
  email: string;
  role: UserRole;
  sendWelcomeEmail: boolean;
}
export interface NewUserErrorType {
  name: string;
  email: string;
}
export interface UserEditForm {
  name: string;
  email: string;
  role: UserRole;
}
export interface UserOptions {
  label?: string;
  value?: string;
}
export interface UserButtonActionsOptions {
  title: string;
  icon: string;
  action: (user?:User)=>any;
  extraClass?: string;
  visible: UserFilter | boolean;
}
export interface UserColumns {
  name: string;
  label: string;
  sortable?: boolean;
}
export type UserFilter = (user: User) => boolean;
