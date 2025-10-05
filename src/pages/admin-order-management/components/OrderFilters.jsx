import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const OrderFilters = ({ onFiltersChange, onClearFilters }) => {
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        orderType: '',
        deliveryMethod: '',
        dateRange: 'all',
        customDateFrom: '',
        customDateTo: ''
    });

    const statusOptions = [
        { value: '', label: 'All Status' },
        { value: 'pending', label: 'Pending' },
        { value: 'confirmed', label: 'Confirmed' },
        { value: 'in-production', label: 'In Production' },
        { value: 'ready', label: 'Ready' },
        { value: 'out-for-delivery', label: 'Out for Delivery' },
        { value: 'delivered', label: 'Delivered' },
        { value: 'completed', label: 'Completed' },
        { value: 'cancelled', label: 'Cancelled' }
    ];

    const orderTypeOptions = [
        { value: '', label: 'All Types' },
        { value: 'ready-made', label: 'Ready-made Cakes' },
        { value: 'custom', label: 'Custom Cakes' },
        { value: 'bento', label: 'Bento Cakes' }
    ];

    const deliveryMethodOptions = [
        { value: '', label: 'All Methods' },
        { value: 'delivery', label: 'Home Delivery' },
        { value: 'pickup', label: 'Self Pickup' }
    ];

    const dateRangeOptions = [
        { value: 'all', label: 'All Time' },
        { value: 'today', label: 'Today' },
        { value: 'tomorrow', label: 'Tomorrow' },
        { value: 'this-week', label: 'This Week' },
        { value: 'next-week', label: 'Next Week' },
        { value: 'this-month', label: 'This Month' },
        { value: 'custom', label: 'Custom Range' }
    ];

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };

    const handleClearFilters = () => {
        const clearedFilters = {
            search: '',
            status: '',
            orderType: '',
            deliveryMethod: '',
            dateRange: 'all',
            customDateFrom: '',
            customDateTo: ''
        };
        setFilters(clearedFilters);
        onClearFilters();
    };

    const hasActiveFilters = Object.values(filters)?.some(value =>
        value !== '' && value !== 'all'
    );

    return (
        <div className="bg-card rounded-lg border border-border p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-medium text-lg text-foreground">
                    Filter Orders
                </h3>
                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearFilters}
                        iconName="X"
                        iconPosition="left"
                    >
                        Clear Filters
                    </Button>
                )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {/* Search */}
                <div className="lg:col-span-2">
                    <Input
                        type="search"
                        placeholder="Search by order number, customer name, or phone..."
                        value={filters?.search}
                        onChange={(e) => handleFilterChange('search', e?.target?.value)}
                        className="w-full"
                    />
                </div>

                {/* Status Filter */}
                <Select
                    options={statusOptions}
                    value={filters?.status}
                    onChange={(value) => handleFilterChange('status', value)}
                    placeholder="Filter by status"
                />

                {/* Order Type Filter */}
                <Select
                    options={orderTypeOptions}
                    value={filters?.orderType}
                    onChange={(value) => handleFilterChange('orderType', value)}
                    placeholder="Filter by type"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Delivery Method */}
                <Select
                    options={deliveryMethodOptions}
                    value={filters?.deliveryMethod}
                    onChange={(value) => handleFilterChange('deliveryMethod', value)}
                    placeholder="Filter by delivery method"
                />

                {/* Date Range */}
                <Select
                    options={dateRangeOptions}
                    value={filters?.dateRange}
                    onChange={(value) => handleFilterChange('dateRange', value)}
                    placeholder="Filter by date range"
                />

                {/* Custom Date Range */}
                {filters?.dateRange === 'custom' && (
                    <div className="flex space-x-2">
                        <Input
                            type="date"
                            value={filters?.customDateFrom}
                            onChange={(e) => handleFilterChange('customDateFrom', e?.target?.value)}
                            placeholder="From date"
                        />
                        <Input
                            type="date"
                            value={filters?.customDateTo}
                            onChange={(e) => handleFilterChange('customDateTo', e?.target?.value)}
                            placeholder="To date"
                        />
                    </div>
                )}
            </div>
            {/* Quick Filter Buttons */}
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleFilterChange('status', 'pending')}
                    className={filters?.status === 'pending' ? 'bg-warning text-warning-foreground' : ''}
                >
                    Pending Orders
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleFilterChange('status', 'in-production')}
                    className={filters?.status === 'in-production' ? 'bg-primary text-primary-foreground' : ''}
                >
                    In Production
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleFilterChange('orderType', 'custom')}
                    className={filters?.orderType === 'custom' ? 'bg-accent text-accent-foreground' : ''}
                >
                    Custom Cakes
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleFilterChange('dateRange', 'today')}
                    className={filters?.dateRange === 'today' ? 'bg-success text-success-foreground' : ''}
                >
                    Today's Orders
                </Button>
            </div>
        </div>
    );
};

export default OrderFilters;