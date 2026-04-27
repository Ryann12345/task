import { TaskStatus, Priority } from '@appTypes/types';

export interface StatusProperties {
    bgColor: string;
    color: string;
    label: string;
    icon: string;
    validTransitions: TaskStatus[];
}

export interface StatusMapping {
    [key: string]: StatusProperties;
}

export const statusMapping: StatusMapping = {
    Todo: {
        bgColor: 'rgba(66, 82, 110, 0.1)',
        color: '#42526E',
        label: '待办',
        icon: 'Todo',
        validTransitions: ['InProgress'],
    },
    InProgress: {
        bgColor: 'rgba(0, 82, 204, 0.1)',
        color: '#0052CC',
        label: '进行中',
        icon: 'InProgress',
        validTransitions: ['Blocked', 'InQA'],
    },
    InQA: {
        bgColor: 'rgba(101, 84, 192, 0.1)',
        color: '#6554C0',
        label: '测试中',
        icon: 'InQA',
        validTransitions: ['Done', 'Todo'],
    },
    Blocked: {
        bgColor: 'rgba(255, 101, 82, 0.1)',
        color: '#FF6552',
        label: '阻塞',
        icon: 'Blocked',
        validTransitions: ['Todo', 'InProgress'],
    },
    Done: {
        bgColor: 'rgba(54, 179, 126, 0.1)',
        color: '#36B37E',
        label: '已完成',
        icon: 'Done',
        validTransitions: ['Deployed', 'Todo'],
    },
    Deployed: {
        bgColor: 'rgba(0, 135, 90, 0.1)',
        color: '#00875A',
        label: '已上线',
        icon: 'Deployed',
        validTransitions: ['Todo'],
    },
};

export interface PriorityProperties {
    bgColor: string;
    color: string;
    label: string;
    icon: string;
    order: number;
}

export interface PriorityMapping {
    [key: string]: PriorityProperties;
}

export const priorityMapping: PriorityMapping = {
    critical: {
        bgColor: 'rgba(255, 84, 82, 0.1)',
        color: '#FF5452',
        label: '紧急',
        icon: 'critical',
        order: 0,
    },
    high: {
        bgColor: 'rgba(255, 165, 0, 0.1)',
        color: '#FFA500',
        label: '高',
        icon: 'high',
        order: 1,
    },
    medium: {
        bgColor: 'rgba(0, 82, 204, 0.1)',
        color: '#0052CC',
        label: '中',
        icon: 'medium',
        order: 2,
    },
    low: {
        bgColor: 'rgba(107, 119, 140, 0.1)',
        color: '#6B778C',
        label: '低',
        icon: 'low',
        order: 3,
    },
};

export const statusOrder: TaskStatus[] = ['Todo', 'InProgress', 'InQA', 'Blocked', 'Done', 'Deployed'];

export const priorityOrder: Priority[] = ['critical', 'high', 'medium', 'low'];
