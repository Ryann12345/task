import { FC, useContext } from 'react';
import { Box, Card, CardContent, Typography, LinearProgress, Chip, Tooltip } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import TodayIcon from '@mui/icons-material/Today';
import { TaskContext } from '@context/TaskContext';

interface StatCardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: 'primary' | 'success' | 'error' | 'warning';
    tooltip?: string;
}

const StatCard: FC<StatCardProps> = ({ title, value, icon, color, tooltip }) => {
    const colorMap = {
        primary: {
            bg: 'rgba(0, 82, 204, 0.08)',
            iconColor: 'primary.main',
        },
        success: {
            bg: 'rgba(0, 135, 90, 0.08)',
            iconColor: 'success.main',
        },
        error: {
            bg: 'rgba(222, 53, 11, 0.08)',
            iconColor: 'error.main',
        },
        warning: {
            bg: 'rgba(255, 153, 31, 0.08)',
            iconColor: 'warning.main',
        },
    };

    const cardContent = (
        <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {title}
                    </Typography>
                    <Box
                        sx={{
                            p: 1,
                            borderRadius: 1,
                            bgcolor: colorMap[color].bg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {icon}
                    </Box>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: colorMap[color].iconColor }}>
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );

    if (tooltip) {
        return <Tooltip title={tooltip}>{cardContent}</Tooltip>;
    }

    return cardContent;
};

export const StatisticsCards: FC = () => {
    const { getStatistics } = useContext(TaskContext);
    const stats = getStatistics();

    const completedRate = stats.completionRate;

    return (
        <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, mb: 3 }}>
                <StatCard
                    title="总任务数"
                    value={stats.total}
                    icon={<DashboardIcon sx={{ color: 'primary.main', fontSize: 20 }} />}
                    color="primary"
                    tooltip="所有任务的总数"
                />
                <StatCard
                    title="已完成"
                    value={stats.completed}
                    icon={<CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />}
                    color="success"
                    tooltip="已标记为完成或已上线的任务数"
                />
                <StatCard
                    title="逾期任务"
                    value={stats.overdue}
                    icon={<WarningAmberIcon sx={{ color: 'error.main', fontSize: 20 }} />}
                    color="error"
                    tooltip="截止日期已过但仍未完成的任务数"
                />
                <StatCard
                    title="今日待办"
                    value={stats.todayTasks}
                    icon={<TodayIcon sx={{ color: 'warning.main', fontSize: 20 }} />}
                    color="warning"
                    tooltip="截止日期为今天且未完成的任务数"
                />
            </Box>

            <Card sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mr: 2 }}>
                        完成率
                    </Typography>
                    <Chip
                        label={`${completedRate}%`}
                        color={completedRate >= 80 ? 'success' : completedRate >= 50 ? 'primary' : 'warning'}
                        size="small"
                        sx={{ fontWeight: 700 }}
                    />
                </Box>
                <LinearProgress
                    variant="determinate"
                    value={completedRate}
                    sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: 'grey.100',
                        '& .MuiLinearProgress-bar': {
                            bgcolor: completedRate >= 80 ? 'success.main' : completedRate >= 50 ? 'primary.main' : 'warning.main',
                        },
                    }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        0%
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {stats.completed}/{stats.total} 任务已完成
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        100%
                    </Typography>
                </Box>
            </Card>
        </Box>
    );
};

export default StatisticsCards;
