export interface User {
  id: string;
  name: string;
  email: string;
  token?: string;
}

export interface Balance {
  tag: 'saldo' | 'receita' | 'despesa';
  saldo: number;
}

export interface Movement {
  id: string;
  description: string;
  value: number;
  type: 'receita' | 'despesa';
  date: string;
}

export interface AuthContextType {
  signed: boolean;
  user: User | null;
  loading: boolean;
  loadingAuth: boolean;
  signUp: (email: string, password: string, nome: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}