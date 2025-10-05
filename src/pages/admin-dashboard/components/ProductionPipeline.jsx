import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductionPipeline = () => {
    const [pipelineData] = useState([
        {
            stage: 'Design Approval',
            orders: [
                { id: 'ORD-1001', customer: 'Sarah J.', item: 'Custom Birthday Cake', priority: 'high' },
                { id: 'ORD-1005', customer: 'Mike R.', item: 'Wedding Cake', priority: 'normal' },
                { id: 'ORD-1008', customer: 'Lisa K.', item: 'Anniversary Cake', priority: 'normal' }
            ],
            color: 'warning',
            icon: 'Palette'
        },
        {
            stage: 'Preparation',
            orders: [
                { id: 'ORD-1002', customer: 'Emma S.', item: 'Chocolate Bento Cake', priority: 'urgent' },
                { id: 'ORD-1006', customer: 'John D.', item: 'Red Velvet Cupcakes', priority: 'normal' }
            ],
            color: 'primary',
            icon: 'ChefHat'
        },
        {
            stage: 'Baking',
            orders: [
                { id: 'ORD-1003', customer: 'David W.', item: 'Vanilla Layer Cake', priority: 'normal' },
                { id: 'ORD-1007', customer: 'Anna M.', item: 'Strawberry Shortcake', priority: 'high' },
                { id: 'ORD-1009', customer: 'Tom B.', item: 'Lemon Drizzle Cake', priority: 'normal' }
            ],
            color: 'accent',
            icon: 'Flame'
        },
        {
            stage: 'Decoration',
            orders: [
                { id: 'ORD-1004', customer: 'Rachel P.', item: 'Fondant Birthday Cake', priority: 'high' }
            ],
            color: 'success',
            icon: 'Sparkles'
        },
        {
            stage: 'Quality Check',
            orders: [
                { id: 'ORD-1010', customer: 'Chris L.', item: 'Tiramisu Cake', priority: 'normal' }
            ],
            color: 'secondary',
            icon: 'CheckCircle'
        }
    ]);

    const getStageColor = (color) => {
        switch (color) {
            case 'warning':
                return 'bg-warning/10 text-warning border-warning/20';
            case 'primary':
                return 'bg-primary/10 text-primary border-primary/20';
            case 'accent':
                return 'bg-accent/10 text-accent-foreground border-accent/20';
            case 'success':
                return 'bg-success/10 text-success border-success/20';
            case 'secondary':
                return 'bg-secondary/10 text-secondary-foreground border-secondary/20';
            default:
                return 'bg-muted/10 text-muted-foreground border-muted/20';
        }
    };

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

    const handleOrderAction = (orderId, action) => {
        console.log(`Action: ${action} for order ${orderId}`);
    };

    const getTotalCapacity = () => {
        return pipelineData?.reduce((total, stage) => total + stage?.orders?.length, 0);
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-soft">
            <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-heading font-semibold text-foreground">
                            Production Pipeline
                        </h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            {getTotalCapacity()} orders in production • Drag to update status
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="text-right">
                            <p className="text-sm font-medium text-foreground">Capacity</p>
                            <p className="text-xs text-muted-foreground">
                                {getTotalCapacity()}/25 orders
                            </p>
                        </div>
                        <div className="w-2 h-8 bg-muted rounded-full overflow-hidden">
                            <div
                                className="bg-primary h-full transition-all duration-300"
                                style={{ height: `${(getTotalCapacity() / 25) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                    {pipelineData?.map((stage, stageIndex) => (
                        <div key={stageIndex} className="space-y-3">
                            {/* Stage Header */}
                            <div className={`p-3 rounded-lg border ${getStageColor(stage?.color)}`}>
                                <div className="flex items-center space-x-2">
                                    <Icon name={stage?.icon} size={16} />
                                    <h3 className="font-body font-medium text-sm">
                                        {stage?.stage}
                                    </h3>
                                    <span className="text-xs bg-background px-2 py-1 rounded-full">
                                        {stage?.orders?.length}
                                    </span>
                                </div>
                            </div>

                            {/* Orders in Stage */}
                            <div className="space-y-2 min-h-[200px]">
                                {stage?.orders?.map((order) => (
                                    <div
                                        key={order?.id}
                                        className="p-3 bg-background border border-border rounded-lg hover:shadow-soft transition-all duration-200 cursor-move group"
                                        draggable
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(order?.priority)}`}>
                                                {order?.priority?.toUpperCase()}
                                            </div>
                                            <Icon
                                                name="GripVertical"
                                                size={14}
                                                className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <p className="font-body font-medium text-sm text-foreground">
                                                {order?.id}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {order?.customer}
                                            </p>
                                            <p className="text-xs text-foreground">
                                                {order?.item}
                                            </p>
                                        </div>

                                        <div className="mt-3 flex items-center space-x-1">
                                            <Button
                                                variant="ghost"
                                                size="xs"
                                                iconName="Eye"
                                                onClick={() => handleOrderAction(order?.id, 'view')}
                                            >
                                                View
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="xs"
                                                iconName="ArrowRight"
                                                onClick={() => handleOrderAction(order?.id, 'move')}
                                            >
                                                Move
                                            </Button>
                                        </div>
                                    </div>
                                ))}

                                {stage?.orders?.length === 0 && (
                                    <div className="p-4 border-2 border-dashed border-muted rounded-lg text-center">
                                        <Icon name="Plus" size={20} className="text-muted-foreground mx-auto mb-2" />
                                        <p className="text-xs text-muted-foreground">
                                            Drop orders here
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pipeline Actions */}
                <div className="mt-6 pt-6 border-t border-border">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
                                Refresh Pipeline
                            </Button>
                            <Button variant="outline" size="sm" iconName="Filter" iconPosition="left">
                                Filter Orders
                            </Button>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" iconName="Download">
                                Export
                            </Button>
                            <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
                                Add Order
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductionPipeline;