import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const OrdersFeed = () => {
    const [orders] = useState([
        {
            id: "ORD-2024-1001",
            customerName: "Sarah Johnson",
            orderType: "Custom Cake",
            priority: "high",
            status: "pending_approval",
            amount: 89.99,
            orderTime: "2 minutes ago",
            items: ["Custom Birthday Cake - Chocolate", "Special Message: Happy 25th Birthday!"]
        },
        {
            id: "ORD-2024-1002",
            customerName: "Michael Chen",
            orderType: "Bento Cake",
            priority: "normal",
            status: "in_production",
            amount: 24.99,
            orderTime: "15 minutes ago",
            items: ["Mini Strawberry Bento Cake", "Pink Frosting Design"]
        },
        {
            id: "ORD-2024-1003",
            customerName: "Emma Rodriguez",
            orderType: "Ready-made",
            priority: "urgent",
            status: "ready_pickup",
            amount: 45.50,
            orderTime: "1 hour ago",
            items: ["Red Velvet Cupcakes (12 pack)", "Cream Cheese Frosting"]
        },
        {
            id: "ORD-2024-1004",
            customerName: "David Wilson",
            orderType: "Custom Cake",
            priority: "normal",
            status: "designing",
            amount: 125.00,
            orderTime: "2 hours ago",
            items: ["Wedding Anniversary Cake", "Gold Decoration Theme"]
        }
    ]);

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'urgent':
                return 'bg-error text-error-foreground';
            case 'high':
                return 'bg-warning text-warning-foreground';
            default:
                return 'bg-muted text-muted-foreground';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending_approval':
                return 'bg-warning/10 text-warning border-warning/20';
            case 'in_production':
                return 'bg-primary/10 text-primary border-primary/20';
            case 'ready_pickup':
                return 'bg-success/10 text-success border-success/20';
            case 'designing':
                return 'bg-accent/10 text-accent-foreground border-accent/20';
            default:
                return 'bg-muted/10 text-muted-foreground border-muted/20';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'pending_approval':
                return 'Pending Approval';
            case 'in_production':
                return 'In Production';
            case 'ready_pickup':
                return 'Ready for Pickup';
            case 'designing':
                return 'Designing';
            default:
                return 'Unknown';
        }
    };

    const handleQuickAction = (orderId, action) => {
        console.log(`Quick action: ${action} for order ${orderId}`);
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-soft">
            <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-heading font-semibold text-foreground">
                        Real-time Orders Feed
                    </h2>
                    <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
                        Refresh
                    </Button>
                </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
                {orders?.map((order) => (
                    <div key={order?.id} className="p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors duration-150">
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-3">
                                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(order?.priority)}`}>
                                    {order?.priority?.toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-body font-medium text-foreground">
                                        {order?.customerName}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {order?.id} • {order?.orderTime}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-heading font-semibold text-foreground">
                                    ${order?.amount}
                                </p>
                                <div className={`inline-flex px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(order?.status)}`}>
                                    {getStatusText(order?.status)}
                                </div>
                            </div>
                        </div>

                        <div className="mb-3">
                            <p className="text-sm font-medium text-foreground mb-1">
                                {order?.orderType}
                            </p>
                            <ul className="text-xs text-muted-foreground space-y-1">
                                {order?.items?.map((item, index) => (
                                    <li key={index}>• {item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Button
                                variant="outline"
                                size="xs"
                                onClick={() => handleQuickAction(order?.id, 'view')}
                            >
                                View Details
                            </Button>
                            {order?.status === 'pending_approval' && (
                                <Button
                                    variant="success"
                                    size="xs"
                                    onClick={() => handleQuickAction(order?.id, 'approve')}
                                >
                                    Approve
                                </Button>
                            )}
                            {order?.status === 'ready_pickup' && (
                                <Button
                                    variant="outline"
                                    size="xs"
                                    iconName="Phone"
                                    onClick={() => handleQuickAction(order?.id, 'notify')}
                                >
                                    Notify Customer
                                </Button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrdersFeed;