export type Priority = "low" | "medium" | "high";

// Tasks page
export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  due_date?: string | null;
  status: "pending" | "completed";
  completed_at?: string | null;
  created_at: string
}

export interface TaskForm {
  title: string;
  description: string;
  priority: Priority;
  due_date: string;
};

// Add task modal
export interface AddTaskModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onError: () => void;
}

// Modal
export interface ModalContentProps {
  formData: { title: string; description: string; priority: Priority; due_date?: string };
  updateForm: (field: string, value: string) => void;
  handleClose: () => void;
  isPending: boolean;
  onSubmit: () => void;
  title?: string;
  submitLabel?: string;
  showDueDate?: boolean;
}

// Recurring tasks
export interface RecurringTask {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  created_at: string;
  last_done?: string; // the day it was last ticked,
}

export interface RecurringTaskForm {
  title: string;
  description: string;
  priority: Priority;
};

export interface AddRecurringTaskModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onError: () => void;
}

// DailyRoutine Card
export interface DailyRoutinesCardProps {
  onSuccess: () => void;
  onError: () => void;
}

// TasksCard
export interface TaskGroups {
  overdue: Task[];
  today: Task[];
  later: Task[];
  completedToday: Task[];
}

export interface ActiveTasksCardProps {
  groups: TaskGroups;
  isLoading: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export interface CompletedTasksCardProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

// DeleteDialog 
export interface DeleteDialogProps {
  open: boolean;
  title: string;
  description: string;
  isPending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}