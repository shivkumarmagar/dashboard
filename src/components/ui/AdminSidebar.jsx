import React, { useState } from 'react';
import Icon from '../AppIcon';


const AdminSidebar = ({ isCollapsed = false, onToggle }) => {
    const [activeItem, setActiveItem] = useState('/admin-dashboard');

    const navigationItems = [
        {
            id: 'dashboard',
            label: 'Dashboard',
            path: '/admin-dashboard',
            icon: 'BarChart3',
            tooltip: 'Business overview and analytics'
        },
        {
            id: 'orders',
            label: 'Order Management',
            path: '/admin-order-management',
            icon: 'ClipboardList',
            tooltip: 'Process and track orders'
        }
    ];

    const handleNavigation = (path) => {
        setActiveItem(path);
        // Navigation logic would be handled by router
        window.location.pathname = path;
    };

    return (
        <aside
            className={`
        fixed left-0 top-0 h-full bg-card border-r border-border z-100
        transition-all duration-300 ease-smooth
        ${isCollapsed ? 'w-16' : 'w-64'}
        lg:translate-x-0
      `}
        >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
                {!isCollapsed && (
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-5 h-5 text-primary-foreground"
                                fill="currentColor"
                            >
                                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V19C3 20.1 3.9 21 5 21H11V19H5V3H13V9H21ZM18 11C16.34 11 15 12.34 15 14C15 15.66 16.34 17 18 17C19.66 17 21 15.66 21 14C21 12.34 19.66 11 18 11ZM18 23L15 20L16.41 18.59L18 20.17L21.59 16.58L23 18L18 23Z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="font-heading font-medium text-lg text-foreground">
                                Cuppie Cake
                            </h1>
                            <p className="text-xs text-muted-foreground font-caption">
                                Admin Panel
                            </p>
                        </div>
                    </div>
                )}

                <button
                    onClick={onToggle}
                    className="p-2 rounded-lg hover:bg-muted transition-colors duration-150"
                    aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    <Icon
                        name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'}
                        size={20}
                        className="text-muted-foreground"
                    />
                </button>
            </div>
            {/* Navigation */}
            <nav className="p-4 space-y-2">
                {navigationItems?.map((item) => (
                    <button
                        key={item?.id}
                        onClick={() => handleNavigation(item?.path)}
                        className={`
              w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg
              transition-all duration-150 ease-smooth group
              ${activeItem === item?.path
                                ? 'bg-primary text-primary-foreground shadow-soft'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            }
              ${isCollapsed ? 'justify-center' : 'justify-start'}
            `}
                        title={isCollapsed ? item?.tooltip : ''}
                    >
                        <Icon
                            name={item?.icon}
                            size={20}
                            className={`
                ${activeItem === item?.path ? 'text-primary-foreground' : ''}
                group-hover:animate-gentle-bounce
              `}
                        />
                        {!isCollapsed && (
                            <span className="font-body font-medium text-sm">
                                {item?.label}
                            </span>
                        )}
                    </button>
                ))}
            </nav>
            {/* Footer */}
            {!isCollapsed && (
                <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-muted rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-2">
                            <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                                <Icon name="Check" size={14} className="text-success-foreground" />
                            </div>
                            <span className="text-xs font-caption text-muted-foreground">
                                System Status
                            </span>
                        </div>
                        <p className="text-xs text-foreground font-body">
                            All systems operational
                        </p>
                    </div>
                </div>
            )}
        </aside>
    );
};

export default AdminSidebar;