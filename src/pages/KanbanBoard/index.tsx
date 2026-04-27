import { FC, useContext, useState } from 'react';
import {
    Box,
    CssBaseline,
    Typography,
    Paper,
    Card,
    CardContent,
    Chip,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
} from '@mui/material';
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
import { statusOrder, statusMapping } from '@utils/taskStatusMapping';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import DashboardIcon from '@mui/icons-material/Dashboard';

const DRAWER_WIDTH = 240;

type PageType = 'dashboard' | 'kanban' | 'history' | 'settings';

export const KanbanBoard: FC = () => {
    const { getTasksByStatus, moveTask, reorderTasks, deleteTask, taskHistory, getStatistics } = useContext(TaskContext);

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [currentPage, setCurrentPage] = useState<PageType>('kanban');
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

    const handlePageChange = (page: PageType) => {
        setCurrentPage(page);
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

    const stats = getStatistics();

    const renderDashboard = () => (
        <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
            <StatisticsCards />

            <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3 }}>
                <Card sx={{ boxShadow: 2 }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <DashboardIcon color="primary" />
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                按状态统计
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            {statusOrder.map((status) => {
                                const count = stats.byStatus[status];
                                const info = statusMapping[status];
                                return (
                                    <Box
                                        key={status}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            p: 1,
                                            bgcolor: 'grey.50',
                                            borderRadius: 1,
                                        }}
                                    >
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Box
                                                sx={{
                                                    width: 10,
                                                    height: 10,
                                                    borderRadius: '50%',
                                                    bgcolor: info?.color,
                                                }}
                                            />
                                            <Typography variant="body2">{info?.label || status}</Typography>
                                        </Box>
                                        <Chip
                                            label={count}
                                            size="small"
                                            sx={{
                                                bgcolor: count > 0 ? info?.bgColor : 'grey.100',
                                                fontWeight: 600,
                                            }}
                                        />
                                    </Box>
                                );
                            })}
                        </Box>
                    </CardContent>
                </Card>

                <Card sx={{ boxShadow: 2 }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <DashboardIcon color="primary" />
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                快捷操作
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Chip
                                label="查看任务看板"
                                onClick={() => handlePageChange('kanban')}
                                sx={{ justifyContent: 'flex-start', p: 2, height: 'auto', cursor: 'pointer' }}
                                clickable
                                color="primary"
                                variant="outlined"
                            />
                            <Chip
                                label="查看操作历史"
                                onClick={() => handlePageChange('history')}
                                sx={{ justifyContent: 'flex-start', p: 2, height: 'auto', cursor: 'pointer' }}
                                clickable
                                variant="outlined"
                            />
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );

    const renderKanban = () => (
        <Box
            sx={{
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                minWidth: 0,
                height: 0,
            }}
        >
            <Box
                sx={{
                    flexGrow: 1,
                    p: 2,
                    overflowX: 'auto',
                    overflowY: 'hidden',
                    bgcolor: 'grey.100',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        gap: 2,
                        flexGrow: 1,
                        minWidth: 'max-content',
                        overflowY: 'auto',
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
    );

    const renderHistory = () => {
        const allHistory = Object.entries(taskHistory)
            .flatMap(([taskId, histories]) =>
                histories.map((h) => ({ ...h, taskId }))
            )
            .sort((a, b) => {
                return b.updatedDateAndTime.localeCompare(a.updatedDateAndTime);
            });

        return (
            <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3 }}>
                <Paper sx={{ p: 3, boxShadow: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                        <HistoryIcon color="primary" />
                        <Typography variant="h5" sx={{ fontWeight: 600 }}>
                            操作历史
                        </Typography>
                    </Box>

                    {allHistory.length === 0 ? (
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                py: 8,
                                color: 'text.secondary',
                            }}
                        >
                            <HistoryIcon sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                            <Typography variant="h6">暂无操作历史</Typography>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                                当您创建或修改任务时，操作记录将显示在这里
                            </Typography>
                        </Box>
                    ) : (
                        <List>
                            {allHistory.map((item, index) => (
                                <div key={`${item.id}-${index}`}>
                                    <ListItem sx={{ py: 2 }}>
                                        <ListItemIcon>
                                            <HistoryIcon color="primary" />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                                    <Chip
                                                        label={item.action}
                                                        size="small"
                                                        color="primary"
                                                        variant="outlined"
                                                    />
                                                    {item.oldValue && item.newValue && (
                                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                                            {item.oldValue} → {item.newValue}
                                                        </Typography>
                                                    )}
                                                </Box>
                                            }
                                            secondary={
                                                <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                                                    {item.updatedDateAndTime}
                                                </Typography>
                                            }
                                        />
                                    </ListItem>
                                    {index < allHistory.length - 1 && <Divider />}
                                </div>
                            ))}
                        </List>
                    )}
                </Paper>
            </Box>
        );
    };

    const renderSettings = () => (
        <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3 }}>
            <Paper sx={{ p: 3, boxShadow: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                    <SettingsIcon color="primary" />
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        设置
                    </Typography>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        py: 8,
                        color: 'text.secondary',
                    }}
                >
                    <SettingsIcon sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                    <Typography variant="h6">设置功能开发中</Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        更多设置选项即将上线
                    </Typography>
                </Box>
            </Paper>
        </Box>
    );

    const renderPageContent = () => {
        switch (currentPage) {
            case 'dashboard':
                return renderDashboard();
            case 'kanban':
                return renderKanban();
            case 'history':
                return renderHistory();
            case 'settings':
                return renderSettings();
            default:
                return renderKanban();
        }
    };

    return (
        <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            <CssBaseline />

            <Sidebar
                open={sidebarOpen}
                currentPage={currentPage}
                onPageChange={handlePageChange}
            />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100vh',
                    overflow: 'hidden',
                    minWidth: 0,
                    transition: (theme) =>
                        theme.transitions.create('margin', {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                    marginLeft: sidebarOpen ? `${DRAWER_WIDTH}px` : 0,
                }}
            >
                <TopToolbar onMenuClick={handleMenuClick} onAddTask={() => handleAddTask()} />

                {renderPageContent()}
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
