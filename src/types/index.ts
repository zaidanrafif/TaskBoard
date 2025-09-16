export type TaskStatus = 'todo' | 'doing' | 'review' | 'done' | 'rework';

export type TaskLabel = 'Feature' | 'Bug' | 'Issue' | 'Undefined';

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

export interface Checklist {
  id: string;
  text: string;
  completed: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignees: TeamMember[];
  dueDate: string;
  label: TaskLabel;
  priority: TaskPriority;
  checklist: Checklist[];
  attachments: Attachment[];
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Column {
  id: TaskStatus;
  title: string;
  tasks: Task[];
}