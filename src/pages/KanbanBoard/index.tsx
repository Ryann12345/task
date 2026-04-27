import { FC, useContext, useState } from 'react';
import { Box, CssBaseline } from '@mui/material';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragEndEvent,
} from '@dnd-kit/core';
import { TaskContext } from '@context/TaskContext';
import { Sidebar } from '@components/Sidebar';
import { TopToolbar } from '@components/TopToolbar';
import { StatisticsCards } from '@components/StatisticsCards';
import { KanbanColumn } from '@components/KanbanColumn';
import { TaskDetailModal } from '@components/TaskDetailModal';
import { AddEditTaskForm } from '@components/AddEditTaskForm';
import { TasksData, TaskStatus } from '@appTypes/types';
import { statusOrder } from '@utils/taskStatusMapping';

const DRAWER_WIDTH = 240;

export const KanbanBoard: FC = () => {
    const { getTasksByStatus, moveTask, reorderTasks, deleteTask } = useContext(TaskContext);

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [selectedTask, setSelectedTask] = useState<TasksData | null>(null);
    const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);
    const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
    const [addTaskInitialStatus, setAddTaskInitialStatus] = useState<TaskStatus>('Todo');
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor)
    );

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        setActiveId(null);

        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        const activeStatus = statusOrder.find((status) => {
            const tasks = getTasksByStatus(status);
            return tasks.some((task) => task.id === activeId);
        });

        if (!activeStatus) return;

        if (statusOrder.includes(overId as TaskStatus)) {
            const targetStatus = overId as TaskStatus;
            if (activeStatus !== targetStatus) {
                const targetTasks = getTasksByStatus(targetStatus);
                const newOrder = targetTasks.length;
                moveTask(activeId, targetStatus, newOrder);
            }
        } else {
            const overStatus = statusOrder.find((status) => {
                const tasks = getTasksByStatus(status);
                return tasks.some((task) => task.id === overId);
            });

            if (overStatus) {
                if (activeStatus === overStatus) {
                    const activeTasks = getTasksByStatus(activeStatus);
                    const oldIndex = activeTasks.findIndex((task) => task.id === activeId);
                    const newIndex = activeTasks.findIndex((task) => task.id === overId);

                    if (oldIndex !== newIndex) {
                        const newTaskIds = activeTasks.map((t) => t.id);
                        newTaskIds.splice(newIndex, 0, newTaskIds.splice(oldIndex, 1)[0]);
                        reorderTasks(activeStatus, newTaskIds);
                    }
                } else {
                    const targetTasks = getTasksByStatus(overStatus);
                    const newOrder = targetTasks.findIndex((task) => task.id === overId);
                    moveTask(activeId, overStatus, newOrder !== -1 ? newOrder : targetTasks.length);
                }
            }
        }
    };

    const handleMenuClick = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const handleAddTask = (status?: TaskStatus) => {
        setAddTaskInitialStatus(status || 'Todo');
        setIsAddTaskOpen(true);
    };

    const handleTaskClick = (task: TasksData) => {
        setSelectedTask(task);
        setIsTaskDetailOpen(true);
    };

    const handleDeleteTask = () => {
        if (selectedTask) {
            deleteTask(selectedTask.id);
            setSelectedTask(null);
            setIsTaskDetailOpen(false);
        }
    };

    const activeTask = activeId
        ? statusOrder
              .flatMap((status) => getTasksByStatus(status))
              .find((task) => task.id === activeId) || null
        : null;

    return (
        <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            <CssBaseline />

            <Sidebar open={sidebarOpen} />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100vh',
                    overflow: 'hidden',
                    transition: (theme) =>
                        theme.transitions.create('margin', {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                    marginLeft: sidebarOpen ? `${DRAWER_WIDTH}px` : 0,
                }}
            >
                <TopToolbar onMenuClick={handleMenuClick} onAddTask={() => handleAddTask()} />

                <Box
                    sx={{
                        flexGrow: 1,
                        p: 3,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        bgcolor: 'grey.50',
                    }}
                >
                    <StatisticsCards />

                    <Box
                        sx={{
                            mt: 2,
                            display: 'flex',
                            gap: 2,
                            overflowX: 'auto',
                            pb: 2,
                            minHeight: '400px',
                        }}
                    >
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCorners}
                            onDragStart={handleDragStart}
                            onDragEnd={handleDragEnd}
                        >
                            {statusOrder.map((status) => (
                                <KanbanColumn
                                    key={status}
                                    status={status}
                                    onTaskClick={handleTaskClick}
                                    onAddTask={() => handleAddTask(status)}
                                />
                            ))}

                            <DragOverlay>
                                {activeTask ? (
                                    <Box
                                        sx={{
                                            opacity: 0.9,
                                            cursor: 'grabbing',
                                            transform: 'rotate(3deg)',
                                        }}
                                    >
                                        <KanbanColumn
                                            status={activeTask.status}
                                            onTaskClick={() => {}}
                                            onAddTask={() => {}}
                                        />
                                    </Box>
                                ) : null}
                            </DragOverlay>
                        </DndContext>
                    </Box>
                </Box>
            </Box>

            <TaskDetailModal
                open={isTaskDetailOpen}
                onClose={() => {
                    setIsTaskDetailOpen(false);
                    setSelectedTask(null);
                }}
                task={selectedTask}
                onDelete={handleDeleteTask}
            />

            <AddEditTaskForm
                open={isAddTaskOpen}
                onClose={() => setIsAddTaskOpen(false)}
                initialStatus={addTaskInitialStatus}
            />
        </Box>
    );
};

export default KanbanBoard;
