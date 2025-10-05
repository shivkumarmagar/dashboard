import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SalesChart = () => {
    const [chartType, setChartType] = useState('bar');
    const [dateRange, setDateRange] = useState('7days');

    const salesData = [
        { name: 'Mon', sales: 2400, orders: 24 },
        { name: 'Tue', sales: 1398, orders: 18 },
        { name: 'Wed', sales: 9800, orders: 45 },
        { name: 'Thu', sales: 3908, orders: 32 },
        { name: 'Fri', sales: 4800, orders: 38 },
        { name: 'Sat', sales: 3800, orders: 41 },
        { name: 'Sun', sales: 4300, orders: 35 }
    ];

    const monthlyData = [
        { name: 'Jan', sales: 45000, orders: 450 },
        { name: 'Feb', sales: 52000, orders: 520 },
        { name: 'Mar', sales: 48000, orders: 480 },
        { name: 'Apr', sales: 61000, orders: 610 },
        { name: 'May', sales: 55000, orders: 550 },
        { name: 'Jun', sales: 67000, orders: 670 }
    ];

    const getCurrentData = () => {
        return dateRange === '7days' ? salesData : monthlyData;
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload?.length) {
            return (
                <div className="bg-popover border border-border rounded-lg p-3 shadow-elevated">
                    <p className="font-medium text-popover-foreground mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm text-success">
                            Sales: ${payload?.[0]?.value?.toLocaleString()}
                        </p>
                        <p className="text-sm text-primary">
                            Orders: {payload?.[1]?.value || payload?.[0]?.payload?.orders}
                        </p>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-soft">
            <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-heading font-semibold text-foreground">
                        Sales Analytics
                    </h2>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant={dateRange === '7days' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setDateRange('7days')}
                        >
                            7 Days
                        </Button>
                        <Button
                            variant={dateRange === 'monthly' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setDateRange('monthly')}
                        >
                            Monthly
                        </Button>
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <Button
                        variant={chartType === 'bar' ? 'default' : 'ghost'}
                        size="sm"
                        iconName="BarChart3"
                        onClick={() => setChartType('bar')}
                    >
                        Bar Chart
                    </Button>
                    <Button
                        variant={chartType === 'line' ? 'default' : 'ghost'}
                        size="sm"
                        iconName="TrendingUp"
                        onClick={() => setChartType('line')}
                    >
                        Line Chart
                    </Button>
                </div>
            </div>
            <div className="p-6">
                <div className="w-full h-80" aria-label="Sales Analytics Chart">
                    <ResponsiveContainer width="100%" height="100%">
                        {chartType === 'bar' ? (
                            <BarChart data={getCurrentData()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(248, 187, 217, 0.2)" />
                                <XAxis
                                    dataKey="name"
                                    stroke="#6B6570"
                                    fontSize={12}
                                    fontFamily="Inter, sans-serif"
                                />
                                <YAxis
                                    stroke="#6B6570"
                                    fontSize={12}
                                    fontFamily="Inter, sans-serif"
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar
                                    dataKey="sales"
                                    fill="#F8BBD9"
                                    radius={[4, 4, 0, 0]}
                                    name="Sales ($)"
                                />
                            </BarChart>
                        ) : (
                            <LineChart data={getCurrentData()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(248, 187, 217, 0.2)" />
                                <XAxis
                                    dataKey="name"
                                    stroke="#6B6570"
                                    fontSize={12}
                                    fontFamily="Inter, sans-serif"
                                />
                                <YAxis
                                    stroke="#6B6570"
                                    fontSize={12}
                                    fontFamily="Inter, sans-serif"
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Line
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#F8BBD9"
                                    strokeWidth={3}
                                    dot={{ fill: '#F8BBD9', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 6, stroke: '#F8BBD9', strokeWidth: 2 }}
                                />
                            </LineChart>
                        )}
                    </ResponsiveContainer>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-center mb-2">
                            <Icon name="DollarSign" size={20} className="text-success" />
                        </div>
                        <p className="text-2xl font-heading font-semibold text-foreground">
                            ${getCurrentData()?.reduce((sum, item) => sum + item?.sales, 0)?.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">Total Sales</p>
                    </div>

                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-center mb-2">
                            <Icon name="ShoppingCart" size={20} className="text-primary" />
                        </div>
                        <p className="text-2xl font-heading font-semibold text-foreground">
                            {getCurrentData()?.reduce((sum, item) => sum + item?.orders, 0)}
                        </p>
                        <p className="text-sm text-muted-foreground">Total Orders</p>
                    </div>

                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-center mb-2">
                            <Icon name="TrendingUp" size={20} className="text-accent-foreground" />
                        </div>
                        <p className="text-2xl font-heading font-semibold text-foreground">
                            ${(getCurrentData()?.reduce((sum, item) => sum + item?.sales, 0) / getCurrentData()?.reduce((sum, item) => sum + item?.orders, 0))?.toFixed(2)}
                        </p>
                        <p className="text-sm text-muted-foreground">Avg Order Value</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SalesChart;