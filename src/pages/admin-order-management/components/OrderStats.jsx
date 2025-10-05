import React from 'react';
import Icon from '../../../components/AppIcon';

const OrderStats = ({ stats }) => {
    const statCards = [
        {
            title: 'Total Orders',
            value: stats?.totalOrders,
            icon: 'Package',
            color: 'text-primary',
            bgColor: 'bg-primary/10'
        },
        {
            title: 'Pending Orders',
            value: stats?.pendingOrders,
            icon: 'Clock',
            color: 'text-warning',
            bgColor: 'bg-warning/10'
        },
        {
            title: 'In Production',
            value: stats?.inProduction,
            icon: 'ChefHat',
            color: 'text-accent',
            bgColor: 'bg-accent/10'
        },
        {
            title: 'Ready for Delivery',
            value: stats?.readyForDelivery,
            icon: 'Truck',
            color: 'text-success',
            bgColor: 'bg-success/10'
        },
        {
            title: 'Today\'s Revenue',
            value: `$${stats?.todayRevenue?.toLocaleString()}`,
            icon: 'DollarSign',
            color: 'text-green-600',
            bgColor: 'bg-green-100'
        },
        {
            title: 'Custom Orders',
            value: stats?.customOrders,
            icon: 'Palette',
            color: 'text-purple-600',
            bgColor: 'bg-purple-100'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
            {statCards?.map((stat, index) => (
                <div key={index} className="bg-card rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-caption text-xs text-muted-foreground uppercase tracking-wide">
                                {stat?.title}
                            </p>
                            <p className="font-heading font-medium text-2xl text-foreground mt-1">
                                {stat?.value}
                            </p>
                        </div>
                        <div className={`w-10 h-10 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
                            <Icon name={stat?.icon} size={20} className={stat?.color} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default OrderStats;