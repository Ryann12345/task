import { FC, useContext, useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Typography,
    Chip,
    IconButton,
    Divider,
    TextField,
    MenuItem,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Paper,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import LabelIcon from '@mui/icons-material/Label';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import HistoryIcon from '@mui/icons-material/History';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { TaskContext } from '@context/TaskContext';
import { TasksData, TaskStatus, Priority } from '@appTypes/types';
import { statusMapping, priorityMapping, statusOrder, priorityOrder } from '@utils/taskStatusMapping';
import { format, parseISO, isValid } from 'date-fns';

interface TaskDetailModalProps {
    open: boolean;
    onClose: () => void;
    task: TasksData | null;
    onDelete: () => void;
}

export const TaskDetailModal: FC<TaskDetailModalProps> = ({ open, onClose, task, onDelete }) => {
    const { editTask, taskHistory } = useContext(TaskContext);

    const [isEditing, setIsEditing] = useState(false);
    const [editedTask, setEditedTask] = useState<Partial<TasksData>>({});
    const [newTag, setNewTag] = useState('');

    useEffect(() => {
        if (task) {
            setEditedTask({
                ...task,
                tags: task.tags || [],
            });
            setIsEditing(false);
        }
    }, [task]);

    const handleSave = () => {
        if (task && editedTask) {
            editTask(task.id, editedTask);
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        if (task) {
            setEditedTask(task);
            setIsEditing(false);
        }
    };

    const handleAddTag = () => {
        const currentTags = editedTask.tags || [];
        if (newTag.trim() && !currentTags.includes(newTag.trim())) {
            setEditedTask({
                ...editedTask,
                tags: [...currentTags, newTag.trim()],
            });
            setNewTag('');
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setEditedTask({
            ...editedTask,
            tags: editedTask.tags?.filter((tag) => tag !== tagToRemove) || [],
        });
    };

    const handleDeleteConfirm = () => {
        if (confirm('确定要删除这个任务吗？此操作不可撤销。')) {
            onDelete();
            onClose();
        }
    };

    if (!task) return null;

    const statusInfo = statusMapping[task.status];
    const priorityInfo = priorityMapping[task.priority];
    const history = taskHistory[task.id] || [];

    const formatDate = (dateStr: string | null) => {
        if (!dateStr) return '未设置';
        try {
            const date = parseISO(dateStr);
            if (isValid(date)) {
                return format(date, 'yyyy年MM月dd日');
            }
            return dateStr;
        } catch {
            return dateStr;
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    maxHeight: '90vh',
                },
            }}
        >
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
                    {isEditing ? (
                        <TextField
                            fullWidth
                            value={editedTask.title || ''}
                            onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                            placeholder="任务标题"
                            variant="standard"
                            sx={{
                                '& .MuiInputBase-input': {
                                    fontSize: '1.25rem',
                                    fontWeight: 600,
                                },
                            }}
                        />
                    ) : (
                        <Typography variant="h5" sx={{ fontWeight: 600 }}>
                            {task.title}
                        </Typography>
                    )}
                </Box>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {!isEditing ? (
                        <>
                            <IconButton onClick={() => setIsEditing(true)} size="small">
                                <EditIcon />
                            </IconButton>
                            <IconButton onClick={handleDeleteConfirm} size="small" color="error">
                                <DeleteIcon />
                            </IconButton>
                        </>
                    ) : (
                        <>
                            <IconButton onClick={handleSave} size="small" color="primary">
                                <SaveIcon />
                            </IconButton>
                            <IconButton onClick={handleCancel} size="small">
                                <CloseIcon />
                            </IconButton>
                        </>
                    )}
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>

            <Divider />

            <DialogContent sx={{ p: 2 }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 3 }}>
                    <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                            描述
                        </Typography>
                        {isEditing ? (
                            <TextField
                                fullWidth
                                multiline
                                rows={6}
                                value={editedTask.description || ''}
                                onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                                placeholder="任务描述..."
                                variant="outlined"
                            />
                        ) : (
                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 2,
                                    bgcolor: 'grey.50',
                                    minHeight: '120px',
                                }}
                            >
                                <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                                    {task.description || '暂无描述'}
                                </Typography>
                            </Paper>
                        )}

                        <Box sx={{ mt: 3 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <HistoryIcon fontSize="small" />
                                操作历史
                            </Typography>
                            {history.length === 0 ? (
                                <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
                                    暂无操作历史
                                </Typography>
                            ) : (
                                <List dense sx={{ bgcolor: 'grey.50', borderRadius: 1, maxHeight: '200px', overflowY: 'auto' }}>
                                    {[...history].reverse().map((item, index) => (
                                        <ListItem key={index} sx={{ borderBottom: index < history.length - 1 ? 1 : 0, borderColor: 'divider' }}>
                                            <ListItemIcon>
                                                <CheckCircleIcon color="success" fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={
                                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                        {item.action}
                                                    </Typography>
                                                }
                                                secondary={
                                                    <Box>
                                                        {item.oldValue && item.newValue && (
                                                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                                {item.oldValue} → {item.newValue}
                                                            </Typography>
                                                        )}
                                                        <Typography variant="caption" sx={{ display: 'block', color: 'text.disabled' }}>
                                                            {item.updatedDateAndTime}
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            )}
                        </Box>
                    </Box>

                    <Box>
                        <Box sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <PriorityHighIcon fontSize="small" />
                                状态
                            </Typography>
                            {isEditing ? (
                                <TextField
                                    fullWidth
                                    select
                                    value={editedTask.status || task.status}
                                    onChange={(e) => setEditedTask({ ...editedTask, status: e.target.value as TaskStatus })}
                                    variant="outlined"
                                    size="small"
                                >
                                    {statusOrder.map((status) => (
                                        <MenuItem key={status} value={status}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Box
                                                    sx={{
                                                        width: 8,
                                                        height: 8,
                                                        borderRadius: '50%',
                                                        bgcolor: statusMapping[status].color,
                                                    }}
                                                />
                                                {statusMapping[status].label}
                                            </Box>
                                        </MenuItem>
                                    ))}
                                </TextField>
                            ) : (
                                <Chip
                                    label={statusInfo?.label || task.status}
                                    sx={{
                                        bgcolor: statusInfo?.bgColor,
                                        color: statusInfo?.color,
                                        fontWeight: 600,
                                        fontSize: '0.875rem',
                                        height: '32px',
                                    }}
                                />
                            )}
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <PriorityHighIcon fontSize="small" />
                                优先级
                            </Typography>
                            {isEditing ? (
                                <TextField
                                    fullWidth
                                    select
                                    value={editedTask.priority || task.priority}
                                    onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value as Priority })}
                                    variant="outlined"
                                    size="small"
                                >
                                    {priorityOrder.map((priority) => (
                                        <MenuItem key={priority} value={priority}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Box
                                                    sx={{
                                                        width: 8,
                                                        height: 8,
                                                        borderRadius: '50%',
                                                        bgcolor: priorityMapping[priority].color,
                                                    }}
                                                />
                                                {priorityMapping[priority].label}
                                            </Box>
                                        </MenuItem>
                                    ))}
                                </TextField>
                            ) : (
                                <Chip
                                    label={priorityInfo?.label || task.priority}
                                    sx={{
                                        bgcolor: priorityInfo?.bgColor,
                                        color: priorityInfo?.color,
                                        fontWeight: 600,
                                        fontSize: '0.875rem',
                                        height: '32px',
                                    }}
                                />
                            )}
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <AccessTimeIcon fontSize="small" />
                                截止日期
                            </Typography>
                            {isEditing ? (
                                <TextField
                                    fullWidth
                                    type="date"
                                    value={editedTask.dueDate || ''}
                                    onChange={(e) => setEditedTask({ ...editedTask, dueDate: e.target.value || null })}
                                    variant="outlined"
                                    size="small"
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                />
                            ) : (
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {formatDate(task.dueDate)}
                                </Typography>
                            )}
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <PersonIcon fontSize="small" />
                                负责人
                            </Typography>
                            {isEditing ? (
                                <TextField
                                    fullWidth
                                    value={editedTask.assignee || ''}
                                    onChange={(e) => setEditedTask({ ...editedTask, assignee: e.target.value || null })}
                                    placeholder="输入负责人姓名"
                                    variant="outlined"
                                    size="small"
                                />
                            ) : (
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {task.assignee || '未分配'}
                                </Typography>
                            )}
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <LabelIcon fontSize="small" />
                                标签
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: isEditing ? 1 : 0 }}>
                                {(isEditing ? (editedTask.tags || []) : task.tags).map((tag, index) => (
                                    <Chip
                                        key={index}
                                        label={tag}
                                        size="small"
                                        onDelete={isEditing ? () => handleRemoveTag(tag) : undefined}
                                        variant="outlined"
                                    />
                                ))}
                                {(!isEditing ? task.tags : editedTask.tags)?.length === 0 && (
                                    <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
                                        暂无标签
                                    </Typography>
                                )}
                            </Box>
                            {isEditing && (
                                <Box sx={{ display: 'flex', gap: 0.5 }}>
                                    <TextField
                                        size="small"
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                handleAddTag();
                                            }
                                        }}
                                        placeholder="添加标签"
                                        variant="outlined"
                                        fullWidth
                                    />
                                    <Button size="small" variant="outlined" onClick={handleAddTag}>
                                        添加
                                    </Button>
                                </Box>
                            )}
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                                创建信息
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                                创建时间: {task.createdDateAndTime}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                                任务ID: {task.id}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </DialogContent>

            {isEditing && (
                <>
                    <Divider />
                    <DialogActions sx={{ p: 2, justifyContent: 'flex-end' }}>
                        <Button onClick={handleCancel} sx={{ textTransform: 'none' }}>
                            取消
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleSave}
                            startIcon={<SaveIcon />}
                            sx={{ textTransform: 'none' }}
                        >
                            保存更改
                        </Button>
                    </DialogActions>
                </>
            )}
        </Dialog>
    );
};

export default TaskDetailModal;
