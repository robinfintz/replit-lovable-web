export interface Task {
  id: string;
  user_id: string;
  title: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskInput {
  title: string;
  user_id: string;
}

export interface UpdateTaskInput {
  title?: string;
  completed?: boolean;
}
