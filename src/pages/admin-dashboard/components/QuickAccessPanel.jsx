import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickAccessPanel = () => {
    const quickActions = [
        {
            id: 'inventory',
            title: 'Inventory Alerts',
            description: '3 items low in stock',
            icon: 'Package',
            color: 'warning',
            urgency: 'medium',
            action: 'View Inventory'
        },
        {
            id: 'staff',
            title: 'Staff Scheduling',
            description: 'Tomorrow: 4 staff scheduled',
            icon: 'Users',
            color: 'primary',
            urgency: 'low',
            action: 'Manage Schedule'
        },
        {
            id: 'messages',
            title: 'Customer Messages',
            description: '7 unread messages',
            icon: 'MessageCircle',
            color: 'error',
            urgency: 'high',
            action: 'View Messages'
        },
        {
            id: 'delivery',
            title: 'Delivery Routes',
            description: '12 deliveries scheduled today',
            icon: 'Truck',
            color: 'success',
            urgency: 'medium',
            action: 'Optimize Routes'
        }
    ];

    const getColorClasses = (color) => {
        switch (color) {
            case 'success':
                return 'bg-success/10 text-success border-success/20';
            case 'warning':
                return 'bg-warning/10 text-warning border-warning/20';
            case 'error':
                return 'bg-error/10 text-error border-error/20';
            default:
                return 'bg-primary/10 text-primary border-primary/20';
        }
    };

    const getUrgencyIndicator = (urgency) => {
        switch (urgency) {
            case 'high':
                return 'bg-error';
            case 'medium':
                return 'bg-warning';
            default:
                return 'bg-success';
        }
    };

    const handleQuickAction = (actionId) => {
        console.log(`Quick action triggered: ${actionId}`);
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-soft">
            <div className="p-6 border-b border-border">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                    Quick Access Panel
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                    Manage critical business operations
                </p>
            </div>
            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quickActions?.map((item) => (
                        <div
                            key={item?.id}
                            className="relative p-4 border border-border rounded-lg hover:shadow-soft transition-all duration-200 group"
                        >
                            {/* Urgency Indicator */}
                            <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${getUrgencyIndicator(item?.urgency)}`}></div>

                            <div className="flex items-start space-x-3">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getColorClasses(item?.color)}`}>
                                    <Icon name={item?.icon} size={20} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h3 className="font-body font-medium text-foreground group-hover:text-primary transition-colors duration-150">
                                        {item?.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {item?.description}
                                    </p>

                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="mt-3 p-0 h-auto font-medium text-primary hover:text-primary-foreground"
                                        onClick={() => handleQuickAction(item?.id)}
                                    >
                                        {item?.action}
                                        <Icon name="ArrowRight" size={14} className="ml-1" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Quick Actions */}
                <div className="mt-6 pt-6 border-t border-border">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <Button
                            variant="outline"
                            size="sm"
                            iconName="Plus"
                            iconPosition="left"
                            className="justify-start"
                            onClick={() => handleQuickAction('add-product')}
                        >
                            Add Product
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            iconName="FileText"
                            iconPosition="left"
                            className="justify-start"
                            onClick={() => handleQuickAction('generate-report')}
                        >
                            Generate Report
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            iconName="Settings"
                            iconPosition="left"
                            className="justify-start"
                            onClick={() => handleQuickAction('settings')}
                        >
                            Settings
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            iconName="Download"
                            iconPosition="left"
                            className="justify-start"
                            onClick={() => handleQuickAction('export-data')}
                        >
                            Export Data
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickAccessPanel;