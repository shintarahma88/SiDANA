export type Role = 'admin' | 'guru';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Transaction {
  id: string;
  type: 'pemasukan' | 'pengeluaran';
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface Task {
  id: string;
  title: string;
  date?: string;
  completed: boolean;
  amount?: number;
  priority: 'High' | 'Medium' | 'Low';  
  category: string;                       
  dueDate: string;
}

export interface DashboardData {
  lastBalance: number;
  yearlyData: { month: string; in: number; out: number }[];
  allocation: { name: string; value: number; color: string }[];
  totalIn: number;
  totalOut: number;
}
