export type Role = 'supervisor' | 'team_member';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: Role;
}

export interface Session {
  access_token: string;
  token_type: 'bearer';
  user: User;
}