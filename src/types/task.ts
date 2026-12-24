// Data Model
export type TaskStatus =
    | 'to-do'
    | 'in-progress'
    | 'testing'
    | 'done';

export type TaskPriority = 
    |'low' 
    | 'medium' 
    | 'high';

export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    assignee: string;
    storyPoints: number;
    createdAt: Date;
}