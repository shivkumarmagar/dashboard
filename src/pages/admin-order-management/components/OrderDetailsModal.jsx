import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import StatusBadge from './StatusBadge';

const OrderDetailsModal = ({ order, isOpen, onClose, onStatusUpdate }) => {
    if (!isOpen || !order) return null;

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        })?.format(amount);
    };

    const formatDate = (date) => {
        return new Date(date)?.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (time) => {
        return new Date(`2000-01-01 ${time}`)?.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-200 p-4">
            <div className="bg-background rounded-lg shadow-modal max-w-4xl w-full max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <div>
                        <h2 className="font-heading font-medium text-xl text-foreground">
                            Order #{order?.orderNumber}
                        </h2>
                        <p className="font-caption text-sm text-muted-foreground">
                            Placed on {formatDate(order?.orderDate)}
                        </p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <StatusBadge status={order?.status} />
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onClose}
                            iconName="X"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
                    <div className="p-6 space-y-6">
                        {/* Customer Information */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-card rounded-lg p-4 border border-border">
                                <h3 className="font-heading font-medium text-lg text-foreground mb-3">
                                    Customer Details
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <Icon name="User" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-foreground">
                                            {order?.customerName}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Icon name="Phone" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-foreground">
                                            {order?.customerPhone}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Icon name="Mail" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-foreground">
                                            {order?.customerEmail}
                                        </span>
                                    </div>
                                    {order?.deliveryAddress && (
                                        <div className="flex items-start space-x-2">
                                            <Icon name="MapPin" size={16} className="text-muted-foreground mt-0.5" />
                                            <span className="font-body text-sm text-foreground">
                                                {order?.deliveryAddress}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="bg-card rounded-lg p-4 border border-border">
                                <h3 className="font-heading font-medium text-lg text-foreground mb-3">
                                    Delivery Information
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <Icon name="Calendar" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-foreground">
                                            {formatDate(order?.deliveryDate)}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Icon name="Clock" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-foreground">
                                            {formatTime(order?.deliveryTime)}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Icon
                                            name={order?.deliveryMethod === 'delivery' ? 'Truck' : 'Store'}
                                            size={16}
                                            className="text-muted-foreground"
                                        />
                                        <span className="font-body text-sm text-foreground capitalize">
                                            {order?.deliveryMethod === 'delivery' ? 'Home Delivery' : 'Self Pickup'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="bg-card rounded-lg p-4 border border-border">
                            <h3 className="font-heading font-medium text-lg text-foreground mb-4">
                                Order Items
                            </h3>
                            <div className="space-y-4">
                                {order?.items?.map((item, index) => (
                                    <div key={index} className="flex items-center space-x-4 p-3 bg-muted/30 rounded-lg">
                                        {item?.image && (
                                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={item?.image}
                                                    alt={item?.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="flex-1">
                                            <h4 className="font-body font-medium text-sm text-foreground">
                                                {item?.name}
                                            </h4>
                                            {item?.customizations && (
                                                <div className="mt-1 space-y-1">
                                                    {Object.entries(item?.customizations)?.map(([key, value]) => (
                                                        <p key={key} className="font-caption text-xs text-muted-foreground">
                                                            {key}: {value}
                                                        </p>
                                                    ))}
                                                </div>
                                            )}
                                            {item?.specialInstructions && (
                                                <p className="font-caption text-xs text-muted-foreground mt-1">
                                                    Note: {item?.specialInstructions}
                                                </p>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <p className="font-body text-sm text-muted-foreground">
                                                Qty: {item?.quantity}
                                            </p>
                                            <p className="font-body font-medium text-sm text-foreground">
                                                {formatCurrency(item?.price * item?.quantity)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Payment Information */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-card rounded-lg p-4 border border-border">
                                <h3 className="font-heading font-medium text-lg text-foreground mb-3">
                                    Payment Details
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="font-body text-sm text-muted-foreground">Subtotal:</span>
                                        <span className="font-body text-sm text-foreground">
                                            {formatCurrency(order?.subtotal)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-body text-sm text-muted-foreground">Delivery Fee:</span>
                                        <span className="font-body text-sm text-foreground">
                                            {formatCurrency(order?.deliveryFee)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-body text-sm text-muted-foreground">Tax:</span>
                                        <span className="font-body text-sm text-foreground">
                                            {formatCurrency(order?.tax)}
                                        </span>
                                    </div>
                                    <div className="border-t border-border pt-2">
                                        <div className="flex justify-between">
                                            <span className="font-body font-medium text-sm text-foreground">Total:</span>
                                            <span className="font-body font-medium text-sm text-foreground">
                                                {formatCurrency(order?.total)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="mt-3">
                                        <span className={`
                      inline-flex items-center px-2 py-1 rounded-full text-xs font-caption
                      ${order?.paymentStatus === 'paid' ? 'bg-success/20 text-success-foreground' : 'bg-warning/20 text-warning-foreground'
                                            }
                    `}>
                                            {order?.paymentStatus === 'paid' ? 'Paid' : 'Pending Payment'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-card rounded-lg p-4 border border-border">
                                <h3 className="font-heading font-medium text-lg text-foreground mb-3">
                                    Order Timeline
                                </h3>
                                <div className="space-y-3">
                                    {order?.timeline?.map((event, index) => (
                                        <div key={index} className="flex items-start space-x-3">
                                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                                            <div>
                                                <p className="font-body text-sm text-foreground">
                                                    {event?.action}
                                                </p>
                                                <p className="font-caption text-xs text-muted-foreground">
                                                    {new Date(event.timestamp)?.toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between p-6 border-t border-border bg-muted/30">
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            onClick={() => console.log('Print order')}
                            iconName="Printer"
                            iconPosition="left"
                        >
                            Print Order
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => console.log('Message customer')}
                            iconName="MessageCircle"
                            iconPosition="left"
                        >
                            Message Customer
                        </Button>
                    </div>
                    <Button onClick={onClose}>
                        Close
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailsModal;