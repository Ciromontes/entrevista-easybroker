// ...existing code...
// Tipos reutilizables para el ejemplo de signup
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string; // ISO date
  avatarUrl?: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  name?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

