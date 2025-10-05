import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import StatusBadge from './StatusBadge';
import OrderActions from './OrderActions';

const OrdersTable = ({ orders, onOrderSelect, onBulkAction, onStatusUpdate, onViewDetails }) => {
    const [selectedOrders, setSelectedOrders] = useState([]);
    const [sortConfig, setSortConfig] = useState({ key: 'orderDate', direction: 'desc' });

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectedOrders(orders?.map(order => order?.id));
        } else {
            setSelectedOrders([]);
        }
    };

    const handleSelectOrder = (orderId, checked) => {
        if (checked) {
            setSelectedOrders([...selectedOrders, orderId]);
        } else {
            setSelectedOrders(selectedOrders?.filter(id => id !== orderId));
        }
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedOrders = React.useMemo(() => {
        const sortableOrders = [...orders];
        if (sortConfig?.key) {
            sortableOrders?.sort((a, b) => {
                if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
                    return sortConfig?.direction === 'asc' ? -1 : 1;
                }
                if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
                    return sortConfig?.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableOrders;
    }, [orders, sortConfig]);

    const getSortIcon = (columnKey) => {
        if (sortConfig?.key !== columnKey) {
            return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
        }
        return sortConfig?.direction === 'asc'
            ? <Icon name="ArrowUp" size={14} className="text-foreground" />
            : <Icon name="ArrowDown" size={14} className="text-foreground" />;
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        })?.format(amount);
    };

    const formatDate = (date) => {
        return new Date(date)?.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="bg-card rounded-lg border border-border overflow-hidden">
            {/* Bulk Actions Bar */}
            {selectedOrders?.length > 0 && (
                <div className="bg-primary/10 border-b border-border px-6 py-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-body text-foreground">
                            {selectedOrders?.length} order{selectedOrders?.length !== 1 ? 's' : ''} selected
                        </span>
                        <div className="flex items-center space-x-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onBulkAction('print', selectedOrders)}
                                iconName="Printer"
                                iconPosition="left"
                            >
                                Print
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onBulkAction('export', selectedOrders)}
                                iconName="Download"
                                iconPosition="left"
                            >
                                Export
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onBulkAction('update-status', selectedOrders)}
                                iconName="Edit"
                                iconPosition="left"
                            >
                                Update Status
                            </Button>
                        </div>
                    </div>
                </div>
            )}
            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted/50">
                        <tr>
                            <th className="w-12 px-6 py-4 text-left">
                                <Checkbox
                                    checked={selectedOrders?.length === orders?.length && orders?.length > 0}
                                    onChange={(e) => handleSelectAll(e?.target?.checked)}
                                />
                            </th>
                            <th className="px-6 py-4 text-left">
                                <button
                                    onClick={() => handleSort('orderNumber')}
                                    className="flex items-center space-x-2 font-body font-medium text-sm text-foreground hover:text-primary transition-colors"
                                >
                                    <span>Order #</span>
                                    {getSortIcon('orderNumber')}
                                </button>
                            </th>
                            <th className="px-6 py-4 text-left">
                                <button
                                    onClick={() => handleSort('customerName')}
                                    className="flex items-center space-x-2 font-body font-medium text-sm text-foreground hover:text-primary transition-colors"
                                >
                                    <span>Customer</span>
                                    {getSortIcon('customerName')}
                                </button>
                            </th>
                            <th className="px-6 py-4 text-left">
                                <span className="font-body font-medium text-sm text-foreground">Type</span>
                            </th>
                            <th className="px-6 py-4 text-left">
                                <span className="font-body font-medium text-sm text-foreground">Status</span>
                            </th>
                            <th className="px-6 py-4 text-left">
                                <button
                                    onClick={() => handleSort('deliveryDate')}
                                    className="flex items-center space-x-2 font-body font-medium text-sm text-foreground hover:text-primary transition-colors"
                                >
                                    <span>Delivery Date</span>
                                    {getSortIcon('deliveryDate')}
                                </button>
                            </th>
                            <th className="px-6 py-4 text-left">
                                <button
                                    onClick={() => handleSort('total')}
                                    className="flex items-center space-x-2 font-body font-medium text-sm text-foreground hover:text-primary transition-colors"
                                >
                                    <span>Total</span>
                                    {getSortIcon('total')}
                                </button>
                            </th>
                            <th className="px-6 py-4 text-left">
                                <span className="font-body font-medium text-sm text-foreground">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedOrders?.map((order) => (
                            <tr key={order?.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                                <td className="px-6 py-4">
                                    <Checkbox
                                        checked={selectedOrders?.includes(order?.id)}
                                        onChange={(e) => handleSelectOrder(order?.id, e?.target?.checked)}
                                    />
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-2">
                                        <span className="font-data font-medium text-sm text-foreground">
                                            #{order?.orderNumber}
                                        </span>
                                        {order?.isUrgent && (
                                            <Icon name="AlertTriangle" size={14} className="text-warning" />
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-body font-medium text-sm text-foreground">
                                            {order?.customerName}
                                        </p>
                                        <p className="font-caption text-xs text-muted-foreground">
                                            {order?.customerPhone}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-2">
                                        {order?.cakeImage && (
                                            <div className="w-8 h-8 rounded-md overflow-hidden">
                                                <Image
                                                    src={order?.cakeImage}
                                                    alt={order?.cakeType}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <div>
                                            <p className="font-body text-sm text-foreground capitalize">
                                                {order?.orderType?.replace('-', ' ')}
                                            </p>
                                            {order?.orderType === 'custom' && order?.needsApproval && (
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-caption bg-warning/20 text-warning-foreground">
                                                    Needs Approval
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={order?.status} />
                                </td>
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-body text-sm text-foreground">
                                            {formatDate(order?.deliveryDate)}
                                        </p>
                                        <p className="font-caption text-xs text-muted-foreground">
                                            {order?.deliveryTime} • {order?.deliveryMethod === 'delivery' ? 'Delivery' : 'Pickup'}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="font-body font-medium text-sm text-foreground">
                                        {formatCurrency(order?.total)}
                                    </p>
                                </td>
                                <td className="px-6 py-4">
                                    <OrderActions
                                        order={order}
                                        onStatusUpdate={onStatusUpdate}
                                        onViewDetails={onViewDetails}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Empty State */}
            {orders?.length === 0 && (
                <div className="text-center py-12">
                    <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-heading font-medium text-lg text-foreground mb-2">
                        No orders found
                    </h3>
                    <p className="font-body text-muted-foreground">
                        Try adjusting your filters or check back later for new orders.
                    </p>
                </div>
            )}
        </div>
    );
};

export default OrdersTable;