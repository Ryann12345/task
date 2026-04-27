import { FC, useContext, useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    IconButton,
    Tooltip,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Button,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddIcon from '@mui/icons-material/Add';
import { TaskContext } from '@context/TaskContext';
import { TasksData, TaskStatus } from '@appTypes/types';
import { statusMapping, priorityMapping } from '@utils/taskStatusMapping';
import {
    useDroppable,
} from '@dnd-kit/core';
import {
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format, parseISO, isToday, isBefore } from 'date-fns';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import LabelIcon from '@mui/icons-material/Label';

interface SortableTaskCardProps {
    task: TasksData;
    onClick: () => void;
}

const SortableTaskCard: FC<SortableTaskCardProps> = ({ task, onClick }) => {
    const {
        appState,
        toggleTaskSelection,
    } = useContext(TaskContext);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const isSelected = appState.selectedTasks.includes(task.id);
    const priorityInfo = priorityMapping[task.priority];
    const statusInfo = statusMapping[task.status];

    const isOverdue = task.dueDate && isBefore(parseISO(task.dueDate), new Date()) && task.status !== 'Done' && task.status !== 'Deployed';
    const isTodayDue = task.dueDate && isToday(parseISO(task.dueDate));

    return (
        <Box
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={(e) => {
                if (e.shiftKey) {
                    toggleTaskSelection(task.id);
                } else {
                    onClick();
                }
            }}
            sx={{
                mb: 1,
                cursor: 'grab',
                '&:active': {
                    cursor: 'grabbing',
                },
            }}
        >
            <Card
                sx={{
                    border: isSelected ? '2px solid' : '1px solid',
                    borderColor: isSelected ? 'primary.main' : 'divider',
                    '&:hover': {
                        boxShadow: 2,
                    },
                    transition: 'all 0.2s ease',
                }}
            >
                <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.5,
                            }}
                        >
                            {isSelected && (
                                <Chip
                                    size="small"
                                    label="已选择"
                                    color="primary"
                                    variant="outlined"
                                />
                            )}
                            <Chip
                                size="small"
                                label={priorityInfo?.label || task.priority}
                                sx={{
                                    bgcolor: priorityInfo?.bgColor,
                                    color: priorityInfo?.color,
                                    fontWeight: 600,
                                }}
                            />
                        </Box>
                        <Chip
                            size="small"
                            label={statusInfo?.label || task.status}
                            sx={{
                                bgcolor: statusInfo?.bgColor,
                                color: statusInfo?.color,
                                fontWeight: 600,
                            }}
                        />
                    </Box>

                    <Typography
                        variant="body1"
                        sx={{
                            fontWeight: 500,
                            mb: 0.5,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                        }}
                    >
                        {task.title}
                    </Typography>

                    {task.description && (
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'text.secondary',
                                mb: 1,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            {task.description}
                        </Typography>
                    )}

                    <Box
                        sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 1,
                            alignItems: 'center',
                            mt: 1,
                        }}
                    >
                        {task.dueDate && (
                            <Chip
                                size="small"
                                icon={<AccessTimeIcon sx={{ fontSize: 14 }} />}
                                label={format(parseISO(task.dueDate), 'MMM d')}
                                variant="outlined"
                                sx={{
                                    borderColor: isOverdue
                                        ? 'error.main'
                                        : isTodayDue
                                        ? 'warning.main'
                                        : 'divider',
                                    color: isOverdue
                                        ? 'error.main'
                                        : isTodayDue
                                        ? 'warning.main'
                                        : 'text.secondary',
                                    bgcolor: isOverdue
                                        ? 'rgba(222, 53, 11, 0.05)'
                                        : isTodayDue
                                        ? 'rgba(255, 153, 31, 0.05)'
                                        : 'transparent',
                                    '& .MuiChip-icon': {
                                        color: isOverdue
                                            ? 'error.main'
                                            : isTodayDue
                                            ? 'warning.main'
                                            : 'text.secondary',
                                    },
                                }}
                            />
                        )}
                        {task.assignee && (
                            <Chip
                                size="small"
                                icon={<PersonIcon sx={{ fontSize: 14 }} />}
                                label={task.assignee}
                                variant="outlined"
                            />
                        )}
                        {task.tags.length > 0 &&
                            task.tags.slice(0, 2).map((tag, index) => (
                                <Chip
                                    key={index}
                                    size="small"
                                    icon={<LabelIcon sx={{ fontSize: 14 }} />}
                                    label={tag}
                                    variant="outlined"
                                    sx={{
                                        maxWidth: '100px',
                                        '& .MuiChip-label': {
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                        },
                                    }}
                                />
                            ))}
                        {task.tags.length > 2 && (
                            <Chip
                                size="small"
                                label={`+${task.tags.length - 2}`}
                                variant="outlined"
                            />
                        )}
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mt: 1,
                        }}
                    >
                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            创建于 {task.createdDateAndTime}
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

interface KanbanColumnProps {
    status: TaskStatus;
    onTaskClick: (task: TasksData) => void;
    onAddTask: () => void;
}

export const KanbanColumn: FC<KanbanColumnProps> = ({ status, onTaskClick, onAddTask }) => {
    const { getTasksByStatus } = useContext(TaskContext);
    const tasks = getTasksByStatus(status);
    const taskIds = tasks.map((task) => task.id);
    const statusInfo = statusMapping[status];

    const { setNodeRef, isOver } = useDroppable({
        id: status,
    });

    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
    const menuOpen = Boolean(menuAnchorEl);

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
        setMenuAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setMenuAnchorEl(null);
    };

    return (
        <Box
            sx={{
                flex: 1,
                minWidth: '280px',
                maxWidth: '350px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Card
                sx={{
                    mb: 1,
                    bgcolor: isOver ? 'action.hover' : 'background.paper',
                    transition: 'background-color 0.2s ease',
                }}
            >
                <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box
                                sx={{
                                    width: 12,
                                    height: 12,
                                    borderRadius: '50%',
                                    bgcolor: statusInfo?.color,
                                }}
                            />
                            <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
                                {statusInfo?.label || status}
                            </Typography>
                            <Chip
                                label={tasks.length}
                                size="small"
                                sx={{
                                    bgcolor: tasks.length > 0 ? 'grey.100' : 'grey.50',
                                    color: 'text.secondary',
                                    fontWeight: 600,
                                    height: '20px',
                                }}
                            />
                        </Box>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <Tooltip title="添加任务">
                                <IconButton size="small" onClick={onAddTask}>
                                    <AddIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="更多选项">
                                <IconButton size="small" onClick={handleMenuClick}>
                                    <MoreVertIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            <Menu
                anchorEl={menuAnchorEl}
                open={menuOpen}
                onClose={handleMenuClose}
                PaperProps={{
                    sx: { width: 200 },
                }}
            >
                <MenuItem onClick={() => { handleMenuClose(); onAddTask(); }}>
                    <ListItemIcon>
                        <AddIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="添加任务" />
                </MenuItem>
            </Menu>

            <Box
                ref={setNodeRef}
                sx={{
                    flexGrow: 1,
                    overflowY: 'auto',
                    p: 1,
                    bgcolor: isOver ? 'action.hover' : 'grey.50',
                    borderRadius: 1,
                    minHeight: '100px',
                    transition: 'background-color 0.2s ease',
                }}
            >
                {tasks.length === 0 ? (
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            py: 4,
                            color: 'text.disabled',
                        }}
                    >
                        <Typography variant="body2" sx={{ mb: 1 }}>
                            暂无任务
                        </Typography>
                        <Button
                            size="small"
                            startIcon={<AddIcon />}
                            onClick={onAddTask}
                            sx={{ textTransform: 'none' }}
                        >
                            添加第一个任务
                        </Button>
                    </Box>
                ) : (
                    <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
                        {tasks.map((task) => (
                            <SortableTaskCard
                                key={task.id}
                                task={task}
                                onClick={() => onTaskClick(task)}
                            />
                        ))}
                    </SortableContext>
                )}
            </Box>
        </Box>
    );
};

export default KanbanColumn;
