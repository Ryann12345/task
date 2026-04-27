import { FC, useContext } from 'react';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Typography,
    Tooltip,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import { TaskContext } from '@context/TaskContext';

const DRAWER_WIDTH = 240;

type PageType = 'dashboard' | 'kanban' | 'history' | 'settings';

interface SidebarProps {
    open: boolean;
    currentPage?: PageType;
    onPageChange?: (page: PageType) => void;
}

export const Sidebar: FC<SidebarProps> = ({ open, currentPage = 'kanban', onPageChange }) => {
    const { getStatistics } = useContext(TaskContext);
    const stats = getStatistics();

    const menuItems: { label: string; icon: React.ReactNode; badge: number | null; page: PageType }[] = [
        {
            label: '仪表盘',
            icon: <DashboardIcon />,
            badge: stats.total,
            page: 'dashboard',
        },
        {
            label: '任务看板',
            icon: <AssignmentIcon />,
            badge: null,
            page: 'kanban',
        },
        {
            label: '操作历史',
            icon: <HistoryIcon />,
            badge: null,
            page: 'history',
        },
        {
            label: '设置',
            icon: <SettingsIcon />,
            badge: null,
            page: 'settings',
        },
    ];

    return (
        <Drawer
            sx={{
                width: DRAWER_WIDTH,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: DRAWER_WIDTH,
                    boxSizing: 'border-box',
                    borderRight: '1px solid',
                    borderColor: 'divider',
                },
            }}
            variant="persistent"
            anchor="left"
            open={open}
        >
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    任务看板
                </Typography>
            </Box>
            <Divider />
            <Box sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    概览
                </Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1 }}>
                    <Tooltip title="总任务数">
                        <Box
                            sx={{
                                p: 1.5,
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                boxShadow: 1,
                                textAlign: 'center',
                            }}
                        >
                            <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                {stats.total}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                总任务
                            </Typography>
                        </Box>
                    </Tooltip>
                    <Tooltip title="已完成任务数">
                        <Box
                            sx={{
                                p: 1.5,
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                boxShadow: 1,
                                textAlign: 'center',
                            }}
                        >
                            <Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>
                                {stats.completed}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                已完成
                            </Typography>
                        </Box>
                    </Tooltip>
                    <Tooltip title="逾期任务数">
                        <Box
                            sx={{
                                p: 1.5,
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                boxShadow: 1,
                                textAlign: 'center',
                            }}
                        >
                            <Typography variant="h6" sx={{ fontWeight: 700, color: 'error.main' }}>
                                {stats.overdue}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                逾期
                            </Typography>
                        </Box>
                    </Tooltip>
                    <Tooltip title="今日待办">
                        <Box
                            sx={{
                                p: 1.5,
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                boxShadow: 1,
                                textAlign: 'center',
                            }}
                        >
                            <Typography variant="h6" sx={{ fontWeight: 700, color: 'warning.main' }}>
                                {stats.todayTasks}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                今日待办
                            </Typography>
                        </Box>
                    </Tooltip>
                </Box>
            </Box>
            <Divider />
            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.page} disablePadding>
                        <ListItemButton
                            selected={currentPage === item.page}
                            onClick={() => onPageChange?.(item.page)}
                            sx={{
                                '&.Mui-selected': {
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                    '&:hover': {
                                        bgcolor: 'primary.dark',
                                    },
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.contrastText',
                                    },
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    color: currentPage === item.page ? 'inherit' : 'text.secondary',
                                    minWidth: '40px',
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.label}
                                primaryTypographyProps={{
                                    fontWeight: currentPage === item.page ? 600 : 400,
                                }}
                            />
                            {item.badge !== null && (
                                <Typography
                                    variant="caption"
                                    sx={{
                                        bgcolor: currentPage === item.page ? 'primary.contrastText' : 'primary.main',
                                        color: currentPage === item.page ? 'primary.main' : 'primary.contrastText',
                                        borderRadius: '50%',
                                        width: '20px',
                                        height: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                    }}
                                >
                                    {item.badge}
                                </Typography>
                            )}
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
};

export default Sidebar;
