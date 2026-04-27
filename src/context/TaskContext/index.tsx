import { createContext, FC, ReactNode, useCallback, useEffect, useState } from 'react';
import {
    AppState,
    FilterOptions,
    HistoryData,
    Priority,
    TaskContextType,
    TaskHistory,
    TasksData,
    TaskStatus,
} from '@appTypes/types';
import { format } from 'date-fns';
import { generateUniqueId } from '@utils/generateUniqueId';

const TASKS_STORAGE_KEY = 'kanban_tasks';
const HISTORY_STORAGE_KEY = 'kanban_task_history';
const APP_STATE_STORAGE_KEY = 'kanban_app_state';

const defaultAppState: AppState = {
    filterOptions: {
        status: null,
        priority: null,
        assignee: null,
        tags: null,
        dueDateRange: null,
    },
    searchQuery: '',
    selectedTasks: [],
};

export const TaskContext = createContext<TaskContextType>({} as TaskContextType);

type TaskProviderProps = {
    children: ReactNode;
};

export const TaskProvider: FC<TaskProviderProps> = ({ children }) => {
    const [tasks, setTasks] = useState<TasksData[]>([]);
    const [taskHistory, setTaskHistory] = useState<TaskHistory>({});
    const [appState, setAppState] = useState<AppState>(defaultAppState);

    useEffect(() => {
        const storedTasksJSON = localStorage.getItem(TASKS_STORAGE_KEY);
        const storedTasks: TasksData[] = storedTasksJSON ? JSON.parse(storedTasksJSON) : [];
        setTasks(storedTasks);

        const storedTaskHistoryJSON = localStorage.getItem(HISTORY_STORAGE_KEY);
        const storedTaskHistory: TaskHistory = storedTaskHistoryJSON
            ? JSON.parse(storedTaskHistoryJSON)
            : {};
        setTaskHistory(storedTaskHistory);

        const storedAppStateJSON = localStorage.getItem(APP_STATE_STORAGE_KEY);
        const storedAppState: AppState = storedAppStateJSON
            ? JSON.parse(storedAppStateJSON)
            : defaultAppState;
        setAppState(storedAppState);
    }, []);

    useEffect(() => {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(taskHistory));
    }, [taskHistory]);

    useEffect(() => {
        localStorage.setItem(APP_STATE_STORAGE_KEY, JSON.stringify(appState));
    }, [appState]);

    const getNextOrder = useCallback(
        (status: TaskStatus) => {
            const statusTasks = tasks.filter((t) => t.status === status);
            return statusTasks.length > 0 ? Math.max(...statusTasks.map((t) => t.order)) + 1 : 0;
        },
        [tasks]
    );

    const addTask = useCallback(
        (task: Omit<TasksData, 'id' | 'createdDateAndTime' | 'order'>) => {
            const newTask: TasksData = {
                ...task,
                id: generateUniqueId(),
                createdDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                order: getNextOrder(task.status),
            };

            const newTasks = [...tasks, newTask];
            setTasks(newTasks);

            const history: HistoryData = {
                id: generateUniqueId(),
                action: '创建任务',
                oldValue: null,
                newValue: newTask.title,
                updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
            };
            saveTaskHistory(newTask.id, history);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [tasks, getNextOrder]
    );

    const editTask = useCallback(
        (taskId: string, updates: Partial<TasksData>) => {
            const oldTask = tasks.find((t) => t.id === taskId);
            if (!oldTask) return;

            const updatedTask = { ...oldTask, ...updates };
            const updatedTasks = tasks.map((t) => (t.id === taskId ? updatedTask : t));
            setTasks(updatedTasks);

            const updatedFields: string[] = [];
            if (updates.title && updates.title !== oldTask.title) {
                updatedFields.push('标题');
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改标题',
                    oldValue: oldTask.title,
                    newValue: updates.title,
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
            if (updates.description && updates.description !== oldTask.description) {
                updatedFields.push('描述');
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改描述',
                    oldValue: oldTask.description,
                    newValue: updates.description,
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
            if (updates.status && updates.status !== oldTask.status) {
                updatedFields.push('状态');
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改状态',
                    oldValue: oldTask.status,
                    newValue: updates.status,
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
            if (updates.priority && updates.priority !== oldTask.priority) {
                updatedFields.push('优先级');
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改优先级',
                    oldValue: oldTask.priority,
                    newValue: updates.priority,
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
            if (updates.dueDate !== undefined && updates.dueDate !== oldTask.dueDate) {
                updatedFields.push('截止日期');
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改截止日期',
                    oldValue: oldTask.dueDate || '无',
                    newValue: updates.dueDate || '无',
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
            if (updates.assignee !== undefined && updates.assignee !== oldTask.assignee) {
                updatedFields.push('负责人');
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改负责人',
                    oldValue: oldTask.assignee || '无',
                    newValue: updates.assignee || '无',
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
            if (updates.tags && JSON.stringify(updates.tags) !== JSON.stringify(oldTask.tags)) {
                updatedFields.push('标签');
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改标签',
                    oldValue: oldTask.tags.join(', ') || '无',
                    newValue: updates.tags.join(', ') || '无',
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [tasks]
    );

    const deleteTask = useCallback(
        (taskId: string) => {
            const taskToDelete = tasks.find((t) => t.id === taskId);
            if (!taskToDelete) return;

            const updatedTasks = tasks.filter((task) => task.id !== taskId);
            setTasks(updatedTasks);

            const updatedTaskHistory = { ...taskHistory };
            delete updatedTaskHistory[taskId];
            setTaskHistory(updatedTaskHistory);

            setAppState((prev) => ({
                ...prev,
                selectedTasks: prev.selectedTasks.filter((id) => id !== taskId),
            }));
        },
        [tasks, taskHistory]
    );

    const deleteTasks = useCallback(
        (taskIds: string[]) => {
            const updatedTasks = tasks.filter((task) => !taskIds.includes(task.id));
            setTasks(updatedTasks);

            const updatedTaskHistory = { ...taskHistory };
            taskIds.forEach((taskId) => {
                delete updatedTaskHistory[taskId];
            });
            setTaskHistory(updatedTaskHistory);

            setAppState((prev) => ({
                ...prev,
                selectedTasks: prev.selectedTasks.filter((id) => !taskIds.includes(id)),
            }));
        },
        [tasks, taskHistory]
    );

    const completeTasks = useCallback(
        (taskIds: string[]) => {
            const updatedTasks = tasks.map((task) =>
                taskIds.includes(task.id) ? { ...task, status: 'Done' as TaskStatus } : task
            );
            setTasks(updatedTasks);

            taskIds.forEach((taskId) => {
                const task = tasks.find((t) => t.id === taskId);
                if (task && task.status !== 'Done') {
                    const history: HistoryData = {
                        id: generateUniqueId(),
                        action: '修改状态',
                        oldValue: task.status,
                        newValue: 'Done',
                        updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                    };
                    saveTaskHistory(taskId, history);
                }
            });

            setAppState((prev) => ({
                ...prev,
                selectedTasks: prev.selectedTasks.filter((id) => !taskIds.includes(id)),
            }));
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [tasks]
    );

    const moveTask = useCallback(
        (taskId: string, newStatus: TaskStatus, newOrder: number) => {
            const task = tasks.find((t) => t.id === taskId);
            if (!task) return;

            const oldStatus = task.status;

            if (oldStatus === newStatus) {
                return;
            }

            const updatedTasks = tasks.map((t) =>
                t.id === taskId ? { ...t, status: newStatus, order: newOrder } : t
            );

            setTasks(updatedTasks);

            if (oldStatus !== newStatus) {
                const history: HistoryData = {
                    id: generateUniqueId(),
                    action: '修改状态',
                    oldValue: oldStatus,
                    newValue: newStatus,
                    updatedDateAndTime: format(new Date(), "MMM d, yyyy - h:mm a"),
                };
                saveTaskHistory(taskId, history);
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [tasks]
    );

    const reorderTasks = useCallback(
        (status: TaskStatus, taskIds: string[]) => {
            const updatedTasks = tasks.map((task) => {
                if (task.status !== status) return task;
                const index = taskIds.indexOf(task.id);
                return index !== -1 ? { ...task, order: index } : task;
            });
            setTasks(updatedTasks);
        },
        [tasks]
    );

    const saveTaskHistory = useCallback(
        (taskId: string, history: HistoryData) => {
            setTaskHistory((prev) => ({
                ...prev,
                [taskId]: [...(prev[taskId] || []), history],
            }));
        },
        []
    );

    const setFilterOptions = useCallback((options: Partial<FilterOptions>) => {
        setAppState((prev) => ({
            ...prev,
            filterOptions: {
                ...prev.filterOptions,
                ...options,
            },
        }));
    }, []);

    const setSearchQuery = useCallback((query: string) => {
        setAppState((prev) => ({
            ...prev,
            searchQuery: query,
        }));
    }, []);

    const setSelectedTasks = useCallback((taskIds: string[]) => {
        setAppState((prev) => ({
            ...prev,
            selectedTasks: taskIds,
        }));
    }, []);

    const toggleTaskSelection = useCallback((taskId: string) => {
        setAppState((prev) => {
            const isSelected = prev.selectedTasks.includes(taskId);
            return {
                ...prev,
                selectedTasks: isSelected
                    ? prev.selectedTasks.filter((id) => id !== taskId)
                    : [...prev.selectedTasks, taskId],
            };
        });
    }, []);

    const isOverdue = useCallback((dueDate: string | null) => {
        if (!dueDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        return due < today;
    }, []);

    const isTodayTask = useCallback((dueDate: string | null) => {
        if (!dueDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const due = new Date(dueDate);
        return due >= today && due < tomorrow;
    }, []);

    const getFilteredTasks = useCallback(() => {
        let filtered = [...tasks];

        if (appState.searchQuery) {
            const query = appState.searchQuery.toLowerCase();
            filtered = filtered.filter(
                (task) =>
                    task.title.toLowerCase().includes(query) ||
                    task.description.toLowerCase().includes(query) ||
                    task.tags.some((tag) => tag.toLowerCase().includes(query))
            );
        }

        if (appState.filterOptions.status) {
            filtered = filtered.filter((task) =>
                appState.filterOptions.status!.includes(task.status)
            );
        }

        if (appState.filterOptions.priority) {
            filtered = filtered.filter((task) =>
                appState.filterOptions.priority!.includes(task.priority)
            );
        }

        if (appState.filterOptions.assignee) {
            filtered = filtered.filter((task) =>
                task.assignee ? appState.filterOptions.assignee!.includes(task.assignee) : false
            );
        }

        if (appState.filterOptions.tags) {
            filtered = filtered.filter((task) =>
                appState.filterOptions.tags!.some((tag) => task.tags.includes(tag))
            );
        }

        if (appState.filterOptions.dueDateRange) {
            const { start, end } = appState.filterOptions.dueDateRange;
            if (start) {
                filtered = filtered.filter((task) => task.dueDate && task.dueDate >= start);
            }
            if (end) {
                filtered = filtered.filter((task) => task.dueDate && task.dueDate <= end);
            }
        }

        return filtered;
    }, [tasks, appState]);

    const getTasksByStatus = useCallback(
        (status: TaskStatus) => {
            const filtered = getFilteredTasks();
            return filtered
                .filter((task) => task.status === status)
                .sort((a, b) => a.order - b.order);
        },
        [getFilteredTasks]
    );

    const getStatistics = useCallback(() => {
        const total = tasks.length;
        const completed = tasks.filter((t) => t.status === 'Done' || t.status === 'Deployed').length;
        const overdue = tasks.filter(
            (t) => t.status !== 'Done' && t.status !== 'Deployed' && isOverdue(t.dueDate)
        ).length;
        const todayTasks = tasks.filter(
            (t) => t.status !== 'Done' && t.status !== 'Deployed' && isTodayTask(t.dueDate)
        ).length;
        const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

        const byStatus: Record<TaskStatus, number> = {
            Todo: 0,
            InProgress: 0,
            InQA: 0,
            Blocked: 0,
            Done: 0,
            Deployed: 0,
        };

        const byPriority: Record<Priority, number> = {
            low: 0,
            medium: 0,
            high: 0,
            critical: 0,
        };

        tasks.forEach((task) => {
            byStatus[task.status]++;
            byPriority[task.priority]++;
        });

        return {
            total,
            completed,
            overdue,
            todayTasks,
            completionRate,
            byStatus,
            byPriority,
        };
    }, [tasks, isOverdue, isTodayTask]);

    const contextValue: TaskContextType = {
        tasks,
        taskHistory,
        appState,
        addTask,
        editTask,
        deleteTask,
        deleteTasks,
        completeTasks,
        moveTask,
        reorderTasks,
        saveTaskHistory,
        setFilterOptions,
        setSearchQuery,
        setSelectedTasks,
        toggleTaskSelection,
        getFilteredTasks,
        getTasksByStatus,
        getStatistics,
    };

    return <TaskContext.Provider value={contextValue}>{children}</TaskContext.Provider>;
};
