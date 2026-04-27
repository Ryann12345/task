export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type TaskStatus = 'Todo' | 'InProgress' | 'InQA' | 'Blocked' | 'Done' | 'Deployed';

export interface TasksData {
    id: string;
    title: string;
    createdDateAndTime: string;
    status: TaskStatus;
    description: string;
    priority: Priority;
    dueDate: string | null;
    assignee: string | null;
    tags: string[];
    order: number;
}

export interface HistoryData {
    id: string;
    action: string;
    oldValue: string | null;
    newValue: string | null;
    updatedDateAndTime: string;
}

export interface TaskHistory {
    [id: string]: HistoryData[];
}

export interface FilterOptions {
    status: TaskStatus[] | null;
    priority: Priority[] | null;
    assignee: string[] | null;
    tags: string[] | null;
    dueDateRange: { start: string | null; end: string | null } | null;
}

export interface AppState {
    filterOptions: FilterOptions;
    searchQuery: string;
    selectedTasks: string[];
}

export interface TaskContextType {
    tasks: TasksData[];
    taskHistory: TaskHistory;
    appState: AppState;
    addTask: (task: Omit<TasksData, 'id' | 'createdDateAndTime' | 'order'>) => void;
    editTask: (taskId: string, updates: Partial<TasksData>) => void;
    deleteTask: (taskId: string) => void;
    deleteTasks: (taskIds: string[]) => void;
    completeTasks: (taskIds: string[]) => void;
    moveTask: (taskId: string, newStatus: TaskStatus, newOrder: number) => void;
    reorderTasks: (status: TaskStatus, taskIds: string[]) => void;
    saveTaskHistory: (taskId: string, history: HistoryData) => void;
    setFilterOptions: (options: Partial<FilterOptions>) => void;
    setSearchQuery: (query: string) => void;
    setSelectedTasks: (taskIds: string[]) => void;
    toggleTaskSelection: (taskId: string) => void;
    getFilteredTasks: () => TasksData[];
    getTasksByStatus: (status: TaskStatus) => TasksData[];
    getStatistics: () => {
        total: number;
        completed: number;
        overdue: number;
        todayTasks: number;
        completionRate: number;
        byStatus: Record<TaskStatus, number>;
        byPriority: Record<Priority, number>;
    };
}
