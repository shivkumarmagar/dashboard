import React from 'react';
import Icon from '../../../components/AppIcon';

const StatusBadge = ({ status, size = 'default' }) => {
    const statusConfig = {
        pending: {
            label: 'Pending',
            icon: 'Clock',
            className: 'bg-warning/20 text-warning-foreground border-warning/30'
        },
        confirmed: {
            label: 'Confirmed',
            icon: 'CheckCircle',
            className: 'bg-success/20 text-success-foreground border-success/30'
        },
        'in-production': {
            label: 'In Production',
            icon: 'ChefHat',
            className: 'bg-primary/20 text-primary-foreground border-primary/30'
        },
        ready: {
            label: 'Ready',
            icon: 'Package',
            className: 'bg-accent/20 text-accent-foreground border-accent/30'
        },
        'out-for-delivery': {
            label: 'Out for Delivery',
            icon: 'Truck',
            className: 'bg-blue-100 text-blue-800 border-blue-200'
        },
        delivered: {
            label: 'Delivered',
            icon: 'CheckCircle2',
            className: 'bg-green-100 text-green-800 border-green-200'
        },
        completed: {
            label: 'Completed',
            icon: 'Check',
            className: 'bg-gray-100 text-gray-800 border-gray-200'
        },
        cancelled: {
            label: 'Cancelled',
            icon: 'XCircle',
            className: 'bg-destructive/20 text-destructive-foreground border-destructive/30'
        }
    };

    const config = statusConfig?.[status] || statusConfig?.pending;
    const sizeClasses = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';

    return (
        <span className={`
      inline-flex items-center space-x-1.5 rounded-full border font-caption font-medium
      ${config?.className} ${sizeClasses}
    `}>
            <Icon name={config?.icon} size={size === 'sm' ? 12 : 14} />
            <span>{config?.label}</span>
        </span>
    );
};

export default StatusBadge;