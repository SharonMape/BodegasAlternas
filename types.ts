
export type Status = 'compliant' | 'pending';

export interface WeekStatus {
  label: string;
  completed: boolean | null; // null means future/empty
}

export interface Branch {
  id: string; // Cambiado a string para códigos como "C02"
  name: string;
  percentage: number;
  status: Status;
  weeks: WeekStatus[];
}

export interface DashboardStats {
  totalBranches: number;
  compliantCount: number;
  pendingCount: number;
  overallProgress: number;
}
