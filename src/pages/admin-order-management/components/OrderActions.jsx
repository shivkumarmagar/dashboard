import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const OrderActions = ({ order, onStatusUpdate, onViewDetails }) => {
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);

    const statusOptions = [
        { value: 'pending', label: 'Pending' },
        { value: 'confirmed', label: 'Confirmed' },
        { value: 'in-production', label: 'In Production' },
        { value: 'ready', label: 'Ready' },
        { value: 'out-for-delivery', label: 'Out for Delivery' },
        { value: 'delivered', label: 'Delivered' },
        { value: 'completed', label: 'Completed' },
        { value: 'cancelled', label: 'Cancelled' }
    ];

    const handleStatusChange = (newStatus) => {
        onStatusUpdate(order?.id, newStatus);
        setShowStatusDropdown(false);
    };

    const handleViewDetails = () => {
        onViewDetails(order);
    };

    const handleCommunicate = () => {
        // Open communication modal or redirect to messaging
        console.log('Communicate with customer:', order?.customerName);
    };

    const handlePrint = () => {
        // Print order details or production sheet
        console.log('Print order:', order?.orderNumber);
    };

    return (
        <div className="flex items-center space-x-2">
            {/* Quick Status Update */}
            <div className="relative">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                    iconName="Edit3"
                    iconPosition="left"
                >
                    Status
                </Button>

                {showStatusDropdown && (
                    <>
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setShowStatusDropdown(false)}
                        />
                        <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-lg shadow-elevated z-20">
                            <div className="p-2">
                                {statusOptions?.map((status) => (
                                    <button
                                        key={status?.value}
                                        onClick={() => handleStatusChange(status?.value)}
                                        className={`
                      w-full text-left px-3 py-2 rounded-md text-sm font-body
                      transition-colors duration-150
                      ${order?.status === status?.value
                                                ? 'bg-primary text-primary-foreground'
                                                : 'hover:bg-muted text-popover-foreground'
                                            }
                    `}
                                    >
                                        {status?.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
            {/* View Details */}
            <Button
                variant="ghost"
                size="sm"
                onClick={handleViewDetails}
                iconName="Eye"
                iconPosition="left"
            >
                View
            </Button>
            {/* More Actions Dropdown */}
            <div className="relative group">
                <Button
                    variant="ghost"
                    size="icon"
                    iconName="MoreVertical"
                />

                <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-lg shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-20">
                    <div className="p-2">
                        <button
                            onClick={handleCommunicate}
                            className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body text-popover-foreground hover:bg-muted transition-colors duration-150"
                        >
                            <Icon name="MessageCircle" size={14} />
                            <span>Message Customer</span>
                        </button>

                        <button
                            onClick={handlePrint}
                            className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body text-popover-foreground hover:bg-muted transition-colors duration-150"
                        >
                            <Icon name="Printer" size={14} />
                            <span>Print Order</span>
                        </button>

                        {order?.orderType === 'custom' && (
                            <button
                                className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body text-popover-foreground hover:bg-muted transition-colors duration-150"
                            >
                                <Icon name="Image" size={14} />
                                <span>View Design</span>
                            </button>
                        )}

                        <div className="border-t border-border my-1" />

                        <button
                            className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body text-destructive hover:bg-destructive/10 transition-colors duration-150"
                        >
                            <Icon name="Trash2" size={14} />
                            <span>Cancel Order</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderActions;