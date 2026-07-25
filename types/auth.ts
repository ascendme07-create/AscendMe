export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  role: "founding" | "member" | "admin";
}

export interface Session {
  userId: string;
  expiresAt: Date;
}