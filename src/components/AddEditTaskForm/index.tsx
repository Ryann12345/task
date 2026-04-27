import { ChangeEvent, FC, useState, useContext, useEffect } from 'react';
import {
    Box,
    Button,
    TextField,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    MenuItem,
    Chip,
    IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import SaveIcon from '@mui/icons-material/Save';
import { TaskContext } from '@context/TaskContext';
import { TasksData, TaskStatus, Priority } from '@appTypes/types';
import { statusMapping, priorityMapping, statusOrder, priorityOrder } from '@utils/taskStatusMapping';

interface AddEditTaskFormProps {
    open: boolean;
    onClose: () => void;
    editTask?: TasksData | null;
    initialStatus?: TaskStatus;
}

export const AddEditTaskForm: FC<AddEditTaskFormProps> = ({ open, onClose, editTask = null, initialStatus = 'Todo' }) => {
    const { addTask, editTask: updateTask } = useContext(TaskContext);

    const [title, setTitle] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [status, setStatus] = useState<TaskStatus>(initialStatus);
    const [priority, setPriority] = useState<Priority>('medium');
    const [dueDate, setDueDate] = useState<string>('');
    const [assignee, setAssignee] = useState<string>('');
    const [tags, setTags] = useState<string[]>([]);
    const [newTag, setNewTag] = useState<string>('');

    const [errors, setErrors] = useState<{ title?: string }>({});

    useEffect(() => {
        if (editTask) {
            setTitle(editTask.title);
            setDescription(editTask.description);
            setStatus(editTask.status);
            setPriority(editTask.priority);
            setDueDate(editTask.dueDate || '');
            setAssignee(editTask.assignee || '');
            setTags([...editTask.tags]);
        } else {
            setTitle('');
            setDescription('');
            setStatus(initialStatus);
            setPriority('medium');
            setDueDate('');
            setAssignee('');
            setTags([]);
        }
        setErrors({});
    }, [editTask, initialStatus]);

    const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
        if (errors.title) {
            setErrors({ ...errors, title: undefined });
        }
    };

    const handleDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
        setDescription(event.target.value);
    };

    const handleStatusChange = (event: ChangeEvent<HTMLInputElement>) => {
        setStatus(event.target.value as TaskStatus);
    };

    const handlePriorityChange = (event: ChangeEvent<HTMLInputElement>) => {
        setPriority(event.target.value as Priority);
    };

    const handleDueDateChange = (event: ChangeEvent<HTMLInputElement>) => {
        setDueDate(event.target.value);
    };

    const handleAssigneeChange = (event: ChangeEvent<HTMLInputElement>) => {
        setAssignee(event.target.value);
    };

    const handleAddTag = () => {
        if (newTag.trim() && !tags.includes(newTag.trim())) {
            setTags([...tags, newTag.trim()]);
            setNewTag('');
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    const handleTagKeyPress = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleAddTag();
        }
    };

    const validate = () => {
        const newErrors: { title?: string } = {};
        if (!title.trim()) {
            newErrors.title = '请输入任务标题';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) {
            return;
        }

        if (editTask) {
            updateTask(editTask.id, {
                title,
                description,
                status,
                priority,
                dueDate: dueDate || null,
                assignee: assignee || null,
                tags,
            });
        } else {
            addTask({
                title,
                description,
                status,
                priority,
                dueDate: dueDate || null,
                assignee: assignee || null,
                tags,
            });
        }

        handleClose();
    };

    const handleClose = () => {
        setTitle('');
        setDescription('');
        setStatus(initialStatus);
        setPriority('medium');
        setDueDate('');
        setAssignee('');
        setTags([]);
        setNewTag('');
        setErrors({});
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    maxHeight: '90vh',
                },
            }}
        >
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {editTask ? '编辑任务' : '新建任务'}
                </Typography>
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500],
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
                    <TextField
                        required
                        label="任务标题"
                        value={title}
                        onChange={handleTitleChange}
                        variant="outlined"
                        fullWidth
                        error={!!errors.title}
                        helperText={errors.title}
                        placeholder="输入任务标题"
                    />

                    <TextField
                        label="任务描述"
                        value={description}
                        onChange={handleDescriptionChange}
                        variant="outlined"
                        fullWidth
                        multiline
                        rows={4}
                        placeholder="输入任务描述（可选）"
                    />

                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
                        <TextField
                            select
                            label="状态"
                            value={status}
                            onChange={handleStatusChange}
                            variant="outlined"
                            fullWidth
                        >
                            {statusOrder.map((s) => (
                                <MenuItem key={s} value={s}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Box
                                            sx={{
                                                width: 8,
                                                height: 8,
                                                borderRadius: '50%',
                                                bgcolor: statusMapping[s].color,
                                            }}
                                        />
                                        {statusMapping[s].label}
                                    </Box>
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="优先级"
                            value={priority}
                            onChange={handlePriorityChange}
                            variant="outlined"
                            fullWidth
                        >
                            {priorityOrder.map((p) => (
                                <MenuItem key={p} value={p}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Box
                                            sx={{
                                                width: 8,
                                                height: 8,
                                                borderRadius: '50%',
                                                bgcolor: priorityMapping[p].color,
                                            }}
                                        />
                                        {priorityMapping[p].label}
                                    </Box>
                                </MenuItem>
                            ))}
                        </TextField>
                    </Box>

                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
                        <TextField
                            label="截止日期"
                            type="date"
                            value={dueDate}
                            onChange={handleDueDateChange}
                            variant="outlined"
                            fullWidth
                            InputLabelProps={{
                                shrink: true,
                            }}
                        />

                        <TextField
                            label="负责人"
                            value={assignee}
                            onChange={handleAssigneeChange}
                            variant="outlined"
                            fullWidth
                            placeholder="输入负责人姓名（可选）"
                        />
                    </Box>

                    <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 500 }}>
                            标签
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
                            {tags.map((tag, index) => (
                                <Chip
                                    key={index}
                                    label={tag}
                                    size="small"
                                    onDelete={() => handleRemoveTag(tag)}
                                    variant="outlined"
                                />
                            ))}
                            {tags.length === 0 && (
                                <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
                                    暂无标签
                                </Typography>
                            )}
                        </Box>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <TextField
                                size="small"
                                value={newTag}
                                onChange={(e) => setNewTag(e.target.value)}
                                onKeyDown={handleTagKeyPress}
                                placeholder="添加标签"
                                variant="outlined"
                                fullWidth
                            />
                            <Button size="small" variant="outlined" onClick={handleAddTag} startIcon={<AddIcon />}>
                                添加
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2, justifyContent: 'flex-end' }}>
                <Button onClick={handleClose} sx={{ textTransform: 'none' }}>
                    取消
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    startIcon={editTask ? <SaveIcon /> : <AddIcon />}
                    sx={{ textTransform: 'none' }}
                >
                    {editTask ? '保存更改' : '创建任务'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddEditTaskForm;
