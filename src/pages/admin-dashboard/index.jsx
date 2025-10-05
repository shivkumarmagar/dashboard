import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/ui/AdminSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import MetricsCard from './components/MetricsCard';
import OrdersFeed from './components/OrdersFeed';
import SalesChart from './components/SalesChart';
import QuickAccessPanel from './components/QuickAccessPanel';
import ProductionPipeline from './components/ProductionPipeline';
import NotificationCenter from './components/NotificationCenter';

const AdminDashboard = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [currentUser] = useState({
        name: 'Admin User',
        email: 'admin@cuppiecake.com',
        role: 'Administrator'
    });

    const breadcrumbItems = [
        { label: 'Admin', path: '/admin', isClickable: true },
        { label: 'Dashboard', path: '/admin-dashboard', isClickable: false }
    ];

    const metricsData = [
        {
            title: 'Daily Orders',
            value: '47',
            change: '+12%',
            changeType: 'increase',
            icon: 'ShoppingCart',
            color: 'primary'
        },
        {
            title: 'Today\'s Revenue',
            value: '$2,847',
            change: '+8.2%',
            changeType: 'increase',
            icon: 'DollarSign',
            color: 'success'
        },
        {
            title: 'Pending Designs',
            value: '8',
            change: '+3',
            changeType: 'increase',
            icon: 'Palette',
            color: 'warning'
        },
        {
            title: 'Scheduled Deliveries',
            value: '23',
            change: '-2',
            changeType: 'decrease',
            icon: 'Truck',
            color: 'error'
        }
    ];

    const handleLogout = () => {
        console.log('Admin logout');
        // Logout logic would be implemented here
    };

    const handleSidebarToggle = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    useEffect(() => {
        document.title = 'Admin Dashboard - Cuppie Cake';
    }, []);

    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar */}
            <AdminSidebar
                isCollapsed={sidebarCollapsed}
                onToggle={handleSidebarToggle}
            />
            {/* Navigation Header */}
            <NavigationHeader
                user={currentUser}
                onLogout={handleLogout}
                sidebarCollapsed={sidebarCollapsed}
            />
            {/* Main Content */}
            <main
                className={`
          pt-16 transition-all duration-300 ease-smooth
          ${sidebarCollapsed ? 'ml-16' : 'ml-64'}
        `}
            >
                <div className="p-6 space-y-6">
                    {/* Breadcrumb */}
                    <BreadcrumbTrail items={breadcrumbItems} />

                    {/* Page Header */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-heading font-semibold text-foreground">
                                Dashboard Overview
                            </h1>
                            <p className="text-muted-foreground mt-1 font-body">
                                Welcome back! Here's what's happening at Cuppie Cake today.
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-medium text-foreground">
                                {new Date()?.toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Last updated: {new Date()?.toLocaleTimeString()}
                            </p>
                        </div>
                    </div>

                    {/* Metrics Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {metricsData?.map((metric, index) => (
                            <MetricsCard
                                key={index}
                                title={metric?.title}
                                value={metric?.value}
                                change={metric?.change}
                                changeType={metric?.changeType}
                                icon={metric?.icon}
                                color={metric?.color}
                            />
                        ))}
                    </div>

                    {/* Main Dashboard Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column - Orders Feed */}
                        <div className="lg:col-span-1">
                            <OrdersFeed />
                        </div>

                        {/* Right Column - Sales Chart */}
                        <div className="lg:col-span-2">
                            <SalesChart />
                        </div>
                    </div>

                    {/* Secondary Grid */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        {/* Quick Access Panel */}
                        <QuickAccessPanel />

                        {/* Notification Center */}
                        <NotificationCenter />
                    </div>

                    {/* Production Pipeline - Full Width */}
                    <div className="w-full">
                        <ProductionPipeline />
                    </div>

                    {/* Footer Section */}
                    <div className="pt-8 border-t border-border">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                <p>© {new Date()?.getFullYear()} Cuppie Cake Admin Dashboard</p>
                                <p className="mt-1">
                                    System Status:
                                    <span className="text-success ml-1">All systems operational</span>
                                </p>
                            </div>

                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <span>Version 2.1.0</span>
                                <span>•</span>
                                <button className="hover:text-foreground transition-colors duration-150">
                                    Support
                                </button>
                                <span>•</span>
                                <button className="hover:text-foreground transition-colors duration-150">
                                    Documentation
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;