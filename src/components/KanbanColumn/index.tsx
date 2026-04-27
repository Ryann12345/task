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
    Paper,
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
import InboxIcon from '@mui/icons-material/Inbox';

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
        opacity: isDragging ? 0.4 : 1,
        zIndex: isDragging ? 999 : 'auto',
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
                mb: 1.5,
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
                        boxShadow: 4,
                        transform: 'translateY(-1px)',
                        borderColor: isSelected ? 'primary.main' : 'primary.light',
                    },
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    overflow: 'visible',
                    '&::before': isSelected ? {
                        content: '""',
                        position: 'absolute',
                        top: -1,
                        left: -1,
                        right: -1,
                        height: '3px',
                        bgcolor: 'primary.main',
                        borderRadius: '3px 3px 0 0',
                    } : undefined,
                }}
            >
                <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.75,
                                flexWrap: 'wrap',
                            }}
                        >
                            {isSelected && (
                                <Chip
                                    size="small"
                                    label="已选择"
                                    color="primary"
                                    sx={{ fontWeight: 600 }}
                                />
                            )}
                            <Chip
                                size="small"
                                label={priorityInfo?.label || task.priority}
                                sx={{
                                    bgcolor: priorityInfo?.bgColor,
                                    color: priorityInfo?.color,
                                    fontWeight: 600,
                                    border: 'none',
                                    '& .MuiChip-label': {
                                        px: 1,
                                    },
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
                                border: 'none',
                                '& .MuiChip-label': {
                                    px: 1,
                                },
                            }}
                        />
                    </Box>

                    <Typography
                        variant="body1"
                        sx={{
                            fontWeight: 600,
                            mb: 1,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            color: 'text.primary',
                            lineHeight: 1.4,
                        }}
                    >
                        {task.title}
                    </Typography>

                    {task.description && (
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'text.secondary',
                                mb: 1.5,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                lineHeight: 1.4,
                            }}
                        >
                            {task.description}
                        </Typography>
                    )}

                    <Box
                        sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 0.75,
                            alignItems: 'center',
                            mt: 1.5,
                        }}
                    >
                        {task.dueDate && (
                            <Chip
                                size="small"
                                icon={<AccessTimeIcon sx={{ fontSize: 14 }} />}
                                label={format(parseISO(task.dueDate), 'MM月dd日')}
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
                                        ? 'rgba(222, 53, 11, 0.08)'
                                        : isTodayDue
                                        ? 'rgba(255, 153, 31, 0.08)'
                                        : 'transparent',
                                    fontWeight: 500,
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
                                sx={{
                                    borderColor: 'divider',
                                    color: 'text.secondary',
                                    fontWeight: 500,
                                }}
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
                                        maxWidth: '120px',
                                        borderColor: 'grey.300',
                                        color: 'text.secondary',
                                        bgcolor: 'grey.50',
                                        fontWeight: 500,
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
                                sx={{
                                    borderColor: 'grey.300',
                                    color: 'text.secondary',
                                    fontWeight: 600,
                                }}
                            />
                        )}
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mt: 2,
                            pt: 1.5,
                            borderTop: '1px solid',
                            borderColor: 'grey.100',
                        }}
                    >
                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            {task.createdDateAndTime}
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
                flex: '0 0 300px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    mb: 1.5,
                    bgcolor: isOver ? 'primary.light' : 'background.paper',
                    transition: 'all 0.2s ease',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: isOver ? 'primary.main' : 'divider',
                    position: 'sticky',
                    top: 0,
                    zIndex: 10,
                }}
            >
                <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Box
                                sx={{
                                    width: 12,
                                    height: 12,
                                    borderRadius: '50%',
                                    bgcolor: statusInfo?.color,
                                    boxShadow: `0 0 0 3px ${statusInfo?.bgColor}`,
                                }}
                            />
                            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'text.primary' }}>
                                {statusInfo?.label || status}
                            </Typography>
                            <Chip
                                label={tasks.length}
                                size="small"
                                sx={{
                                    bgcolor: tasks.length > 0 ? statusInfo?.bgColor : 'grey.100',
                                    color: tasks.length > 0 ? statusInfo?.color : 'text.secondary',
                                    fontWeight: 700,
                                    height: '24px',
                                    minWidth: '24px',
                                    '& .MuiChip-label': {
                                        px: 1,
                                    },
                                }}
                            />
                        </Box>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <Tooltip title="添加任务">
                                <IconButton
                                    size="small"
                                    onClick={onAddTask}
                                    sx={{
                                        bgcolor: 'grey.50',
                                        '&:hover': {
                                            bgcolor: 'grey.100',
                                        },
                                    }}
                                >
                                    <AddIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="更多选项">
                                <IconButton
                                    size="small"
                                    onClick={handleMenuClick}
                                    sx={{
                                        bgcolor: 'grey.50',
                                        '&:hover': {
                                            bgcolor: 'grey.100',
                                        },
                                    }}
                                >
                                    <MoreVertIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    </Box>
                </CardContent>
            </Paper>

            <Menu
                anchorEl={menuAnchorEl}
                open={menuOpen}
                onClose={handleMenuClose}
                PaperProps={{
                    sx: { width: 200, borderRadius: 2, boxShadow: 4 },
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
                    bgcolor: isOver ? 'rgba(0, 82, 204, 0.05)' : 'transparent',
                    borderRadius: 2,
                    minHeight: '200px',
                    transition: 'all 0.2s ease',
                    border: isOver ? '2px dashed' : '2px solid',
                    borderColor: isOver ? 'primary.main' : 'transparent',
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        bgcolor: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        bgcolor: 'rgba(0, 0, 0, 0.1)',
                        borderRadius: '3px',
                        '&:hover': {
                            bgcolor: 'rgba(0, 0, 0, 0.2)',
                        },
                    },
                }}
            >
                {tasks.length === 0 ? (
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            py: 6,
                            px: 2,
                            color: 'text.secondary',
                            textAlign: 'center',
                        }}
                    >
                        <Box
                            sx={{
                                width: 64,
                                height: 64,
                                borderRadius: '50%',
                                bgcolor: 'grey.50',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mb: 2,
                            }}
                        >
                            <InboxIcon sx={{ fontSize: 32, color: 'grey.400' }} />
                        </Box>
                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5, color: 'text.primary' }}>
                            暂无任务
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                            点击下方按钮添加第一个任务
                        </Typography>
                        <Button
                            size="small"
                            startIcon={<AddIcon />}
                            onClick={onAddTask}
                            variant="outlined"
                            sx={{
                                textTransform: 'none',
                                borderRadius: '20px',
                                px: 3,
                                borderColor: 'divider',
                                '&:hover': {
                                    borderColor: 'primary.main',
                                    bgcolor: 'primary.light',
                                },
                            }}
                        >
                            添加任务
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
