export interface User {
  id: number;
  email: string;
  username: string;
  auth_token: string;
  first_name: string;
  last_name: string;
  parent_id: number | null;
  role: string;
  created_at: string;
  updated_at: string;
}