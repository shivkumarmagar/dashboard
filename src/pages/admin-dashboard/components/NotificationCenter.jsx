import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = () => {
    const [notifications] = useState([
        {
            id: 1,
            type: 'order',
            title: 'New Rush Order Received',
            message: 'Custom wedding cake needed by tomorrow 2 PM',
            timestamp: '5 minutes ago',
            priority: 'urgent',
            read: false,
            actionRequired: true
        },
        {
            id: 2,
            type: 'inventory',
            title: 'Low Stock Alert',
            message: 'Vanilla extract running low (2 bottles remaining)',
            timestamp: '15 minutes ago',
            priority: 'medium',
            read: false,
            actionRequired: true
        },
        {
            id: 3,
            type: 'customer',
            title: 'Customer Feedback',
            message: 'Sarah Johnson left a 5-star review for her birthday cake',
            timestamp: '1 hour ago',
            priority: 'low',
            read: true,
            actionRequired: false
        },
        {
            id: 4,
            type: 'delivery',
            title: 'Delivery Completed',
            message: 'Order ORD-1003 successfully delivered to Emma Rodriguez',
            timestamp: '2 hours ago',
            priority: 'low',
            read: true,
            actionRequired: false
        },
        {
            id: 5,
            type: 'system',
            title: 'Payment Processing Issue',
            message: 'Payment gateway experiencing delays - 3 orders affected',
            timestamp: '3 hours ago',
            priority: 'high',
            read: false,
            actionRequired: true
        },
        {
            id: 6,
            type: 'staff',
            title: 'Staff Schedule Update',
            message: 'Maria requested shift change for tomorrow',
            timestamp: '4 hours ago',
            priority: 'medium',
            read: true,
            actionRequired: true
        }
    ]);

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'order':
                return 'ShoppingCart';
            case 'inventory':
                return 'Package';
            case 'customer':
                return 'MessageCircle';
            case 'delivery':
                return 'Truck';
            case 'system':
                return 'AlertTriangle';
            case 'staff':
                return 'Users';
            default:
                return 'Bell';
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'urgent':
                return 'text-error';
            case 'high':
                return 'text-warning';
            case 'medium':
                return 'text-primary';
            default:
                return 'text-muted-foreground';
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'order':
                return 'bg-primary/10 text-primary border-primary/20';
            case 'inventory':
                return 'bg-warning/10 text-warning border-warning/20';
            case 'customer':
                return 'bg-success/10 text-success border-success/20';
            case 'delivery':
                return 'bg-accent/10 text-accent-foreground border-accent/20';
            case 'system':
                return 'bg-error/10 text-error border-error/20';
            case 'staff':
                return 'bg-secondary/10 text-secondary-foreground border-secondary/20';
            default:
                return 'bg-muted/10 text-muted-foreground border-muted/20';
        }
    };

    const unreadCount = notifications?.filter(n => !n?.read)?.length;
    const actionRequiredCount = notifications?.filter(n => n?.actionRequired && !n?.read)?.length;

    const handleNotificationAction = (notificationId, action) => {
        console.log(`Notification action: ${action} for notification ${notificationId}`);
    };

    const handleMarkAllRead = () => {
        console.log('Mark all notifications as read');
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-soft">
            <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <h2 className="text-lg font-heading font-semibold text-foreground">
                            Notification Center
                        </h2>
                        {unreadCount > 0 && (
                            <span className="bg-error text-error-foreground text-xs font-medium px-2 py-1 rounded-full">
                                {unreadCount} new
                            </span>
                        )}
                        {actionRequiredCount > 0 && (
                            <span className="bg-warning text-warning-foreground text-xs font-medium px-2 py-1 rounded-full">
                                {actionRequiredCount} require action
                            </span>
                        )}
                    </div>

                    <div className="flex items-center space-x-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            iconName="CheckCheck"
                            onClick={handleMarkAllRead}
                        >
                            Mark All Read
                        </Button>
                        <Button variant="outline" size="sm" iconName="Settings">
                            Settings
                        </Button>
                    </div>
                </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
                {notifications?.map((notification) => (
                    <div
                        key={notification?.id}
                        className={`p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors duration-150 ${!notification?.read ? 'bg-primary/5' : ''
                            }`}
                    >
                        <div className="flex items-start space-x-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getTypeColor(notification?.type)}`}>
                                <Icon name={getNotificationIcon(notification?.type)} size={16} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-1">
                                    <h3 className={`font-body font-medium text-sm ${!notification?.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                                        {notification?.title}
                                    </h3>
                                    <div className="flex items-center space-x-2 ml-2">
                                        {!notification?.read && (
                                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                                        )}
                                        <Icon
                                            name="Clock"
                                            size={12}
                                            className={getPriorityColor(notification?.priority)}
                                        />
                                    </div>
                                </div>

                                <p className="text-sm text-muted-foreground mb-2">
                                    {notification?.message}
                                </p>

                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground">
                                        {notification?.timestamp}
                                    </span>

                                    {notification?.actionRequired && !notification?.read && (
                                        <div className="flex items-center space-x-2">
                                            <Button
                                                variant="ghost"
                                                size="xs"
                                                onClick={() => handleNotificationAction(notification?.id, 'dismiss')}
                                            >
                                                Dismiss
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="xs"
                                                onClick={() => handleNotificationAction(notification?.id, 'action')}
                                            >
                                                Take Action
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-4 border-t border-border bg-muted/30">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                        {notifications?.length} total notifications
                    </span>
                    <Button variant="ghost" size="sm" iconName="Archive">
                        View Archive
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default NotificationCenter;