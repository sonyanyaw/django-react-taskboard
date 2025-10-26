export interface Task {
  id: string;
  title: string;
  description: string;
  category_id: number;
  priority: string;
  status: string;
  created_at: string;
  due_date?: string | null;
}

export interface Category {
  id: string;
  name: string;
}
