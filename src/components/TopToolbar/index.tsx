import { FC, useContext, useState } from 'react';
import {
    Box,
    Toolbar,
    IconButton,
    InputBase,
    Button,
    Menu,
    Checkbox,
    Chip,
    Typography,
    Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import { TaskContext } from '@context/TaskContext';
import { Priority, TaskStatus } from '@appTypes/types';
import { statusMapping, priorityMapping } from '@utils/taskStatusMapping';

interface TopToolbarProps {
    onMenuClick: () => void;
    onAddTask: () => void;
}

export const TopToolbar: FC<TopToolbarProps> = ({ onMenuClick, onAddTask }) => {
    const {
        appState,
        setSearchQuery,
        setFilterOptions,
        setSelectedTasks,
        completeTasks,
        deleteTasks,
        getFilteredTasks,
    } = useContext(TaskContext);

    const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
    const [tempFilterOptions, setTempFilterOptions] = useState({
        status: appState.filterOptions.status || [],
        priority: appState.filterOptions.priority || [],
    });

    const filteredTasks = getFilteredTasks();
    const allSelected =
        filteredTasks.length > 0 && filteredTasks.every((task) => appState.selectedTasks.includes(task.id));
    const someSelected =
        filteredTasks.length > 0 && filteredTasks.some((task) => appState.selectedTasks.includes(task.id));

    const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
        setFilterAnchorEl(event.currentTarget);
        setTempFilterOptions({
            status: appState.filterOptions.status || [],
            priority: appState.filterOptions.priority || [],
        });
    };

    const handleFilterClose = () => {
        setFilterAnchorEl(null);
    };

    const applyFilters = () => {
        setFilterOptions({
            status: tempFilterOptions.status.length > 0 ? (tempFilterOptions.status as TaskStatus[]) : null,
            priority:
                tempFilterOptions.priority.length > 0 ? (tempFilterOptions.priority as Priority[]) : null,
        });
        handleFilterClose();
    };

    const clearFilters = () => {
        setTempFilterOptions({ status: [], priority: [] });
        setFilterOptions({ status: null, priority: null });
        handleFilterClose();
    };

    const toggleFilterStatus = (status: TaskStatus) => {
        setTempFilterOptions((prev) => ({
            ...prev,
            status: prev.status.includes(status)
                ? prev.status.filter((s) => s !== status)
                : [...prev.status, status],
        }));
    };

    const toggleFilterPriority = (priority: Priority) => {
        setTempFilterOptions((prev) => ({
            ...prev,
            priority: prev.priority.includes(priority)
                ? prev.priority.filter((p) => p !== priority)
                : [...prev.priority, priority],
        }));
    };

    const handleSelectAll = () => {
        if (allSelected) {
            setSelectedTasks([]);
        } else {
            setSelectedTasks(filteredTasks.map((task) => task.id));
        }
    };

    const handleCompleteSelected = () => {
        if (appState.selectedTasks.length > 0) {
            completeTasks(appState.selectedTasks);
        }
    };

    const handleDeleteSelected = () => {
        if (appState.selectedTasks.length > 0 && confirm(`确定要删除选中的 ${appState.selectedTasks.length} 个任务吗？`)) {
            deleteTasks(appState.selectedTasks);
        }
    };

    const hasActiveFilters = appState.filterOptions.status || appState.filterOptions.priority;

    return (
        <>
            <Toolbar
                sx={{
                    bgcolor: 'background.paper',
                    borderBottom: 1,
                    borderColor: 'divider',
                    px: 2,
                }}
            >
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={onMenuClick}
                    sx={{ mr: 2 }}
                >
                    <MenuIcon />
                </IconButton>

                <Box
                    sx={{
                        flexGrow: 1,
                        display: 'flex',
                        alignItems: 'center',
                        maxWidth: '400px',
                    }}
                >
                    <SearchIcon sx={{ color: 'text.disabled', mr: 1 }} />
                    <InputBase
                        placeholder="搜索任务..."
                        value={appState.searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        sx={{
                            flexGrow: 1,
                            bgcolor: 'grey.50',
                            borderRadius: 1,
                            px: 2,
                            py: 0.5,
                        }}
                        endAdornment={
                            appState.searchQuery && (
                                <IconButton
                                    size="small"
                                    onClick={() => setSearchQuery('')}
                                    sx={{ padding: 0.5 }}
                                >
                                    <CloseIcon fontSize="small" />
                                </IconButton>
                            )
                        }
                    />
                </Box>

                <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
                    <IconButton
                        onClick={handleFilterClick}
                        sx={{
                            bgcolor: hasActiveFilters ? 'primary.light' : 'transparent',
                            color: hasActiveFilters ? 'primary.contrastText' : 'inherit',
                        }}
                    >
                        <FilterListIcon />
                    </IconButton>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={onAddTask}
                        sx={{ textTransform: 'none' }}
                    >
                        新建任务
                    </Button>
                </Box>
            </Toolbar>

            {appState.selectedTasks.length > 0 && (
                <Box
                    sx={{
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                        px: 2,
                        py: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Checkbox
                        checked={allSelected}
                        indeterminate={someSelected && !allSelected}
                        onChange={handleSelectAll}
                        sx={{ color: 'inherit', '&.Mui-checked': { color: 'inherit' } }}
                    />
                    <Typography variant="body2">
                        已选择 <strong>{appState.selectedTasks.length}</strong> 个任务
                    </Typography>
                    <Box sx={{ flexGrow: 1 }} />
                    <Button
                        startIcon={<CheckCircleIcon />}
                        onClick={handleCompleteSelected}
                        sx={{ color: 'inherit', textTransform: 'none' }}
                    >
                        批量完成
                    </Button>
                    <Button
                        startIcon={<DeleteIcon />}
                        onClick={handleDeleteSelected}
                        sx={{ color: 'inherit', textTransform: 'none' }}
                    >
                        批量删除
                    </Button>
                    <IconButton onClick={() => setSelectedTasks([])} sx={{ color: 'inherit' }}>
                        <CloseIcon />
                    </IconButton>
                </Box>
            )}

            {hasActiveFilters && (
                <Box
                    sx={{
                        bgcolor: 'grey.50',
                        px: 2,
                        py: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        flexWrap: 'wrap',
                    }}
                >
                    <Typography variant="body2" sx={{ mr: 1, color: 'text.secondary' }}>
                        筛选条件:
                    </Typography>
                    {appState.filterOptions.status?.map((status) => (
                        <Chip
                            key={status}
                            label={statusMapping[status]?.label || status}
                            size="small"
                            onDelete={() =>
                                setFilterOptions({
                                    status:
                                        appState.filterOptions.status!.length > 1
                                            ? (appState.filterOptions.status!.filter(
                                                  (s) => s !== status
                                              ) as TaskStatus[])
                                            : null,
                                })
                            }
                        />
                    ))}
                    {appState.filterOptions.priority?.map((priority) => (
                        <Chip
                            key={priority}
                            label={priorityMapping[priority]?.label || priority}
                            size="small"
                            onDelete={() =>
                                setFilterOptions({
                                    priority:
                                        appState.filterOptions.priority!.length > 1
                                            ? (appState.filterOptions.priority!.filter(
                                                  (p) => p !== priority
                                              ) as Priority[])
                                            : null,
                                })
                            }
                        />
                    ))}
                    <Button
                        size="small"
                        onClick={clearFilters}
                        sx={{ textTransform: 'none', ml: 1 }}
                    >
                        清除所有
                    </Button>
                </Box>
            )}

            <Menu
                anchorEl={filterAnchorEl}
                open={Boolean(filterAnchorEl)}
                onClose={handleFilterClose}
                PaperProps={{
                    sx: { width: 320, p: 2 },
                }}
            >
                <Typography variant="h6" sx={{ mb: 2 }}>
                    筛选条件
                </Typography>

                <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                    状态
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                    {Object.entries(statusMapping).map(([key, value]) => (
                        <Chip
                            key={key}
                            label={value.label}
                            variant={tempFilterOptions.status.includes(key as TaskStatus) ? 'filled' : 'outlined'}
                            onClick={() => toggleFilterStatus(key as TaskStatus)}
                            size="small"
                        />
                    ))}
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                    优先级
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                    {Object.entries(priorityMapping).map(([key, value]) => (
                        <Chip
                            key={key}
                            label={value.label}
                            variant={
                                tempFilterOptions.priority.includes(key as Priority) ? 'filled' : 'outlined'
                            }
                            onClick={() => toggleFilterPriority(key as Priority)}
                            size="small"
                        />
                    ))}
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2 }}>
                    <Button onClick={clearFilters} sx={{ textTransform: 'none' }}>
                        清除
                    </Button>
                    <Button variant="contained" onClick={applyFilters} sx={{ textTransform: 'none' }}>
                        应用
                    </Button>
                </Box>
            </Menu>
        </>
    );
};

export default TopToolbar;
