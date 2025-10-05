import React, { useState } from 'react';
import Icon from '../AppIcon';


const NavigationHeader = ({ user, onLogout, sidebarCollapsed = false }) => {
    const [showUserMenu, setShowUserMenu] = useState(false);

    const currentTime = new Date()?.toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const handleLogout = () => {
        setShowUserMenu(false);
        if (onLogout) {
            onLogout();
        }
    };

    return (
        <header
            className={`
        fixed top-0 right-0 h-16 bg-background border-b border-border z-100
        transition-all duration-300 ease-smooth
        ${sidebarCollapsed ? 'left-16' : 'left-64'}
      `}
        >
            <div className="flex items-center justify-between h-full px-6">
                {/* Left Section - Current Time */}
                <div className="flex items-center space-x-4">
                    <div className="hidden md:block">
                        <p className="text-sm font-caption text-muted-foreground">
                            {currentTime}
                        </p>
                    </div>
                </div>

                {/* Right Section - User Menu */}
                <div className="flex items-center space-x-4">
                    {/* Notifications */}
                    <button className="relative p-2 rounded-lg hover:bg-muted transition-colors duration-150">
                        <Icon name="Bell" size={20} className="text-muted-foreground" />
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full flex items-center justify-center">
                            <span className="w-1.5 h-1.5 bg-error-foreground rounded-full"></span>
                        </span>
                    </button>

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted transition-colors duration-150"
                        >
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <Icon name="User" size={16} className="text-primary-foreground" />
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-sm font-body font-medium text-foreground">
                                    {user?.name || 'Admin User'}
                                </p>
                                <p className="text-xs font-caption text-muted-foreground">
                                    {user?.role || 'Administrator'}
                                </p>
                            </div>
                            <Icon
                                name="ChevronDown"
                                size={16}
                                className={`text-muted-foreground transition-transform duration-150 ${showUserMenu ? 'rotate-180' : ''
                                    }`}
                            />
                        </button>

                        {/* Dropdown Menu */}
                        {showUserMenu && (
                            <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-elevated z-200">
                                <div className="p-3 border-b border-border">
                                    <p className="font-body font-medium text-sm text-popover-foreground">
                                        {user?.name || 'Admin User'}
                                    </p>
                                    <p className="font-caption text-xs text-muted-foreground">
                                        {user?.email || 'admin@cuppiecake.com'}
                                    </p>
                                </div>

                                <div className="p-2">
                                    <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors duration-150">
                                        <Icon name="User" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-popover-foreground">Profile</span>
                                    </button>

                                    <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors duration-150">
                                        <Icon name="Settings" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-popover-foreground">Settings</span>
                                    </button>

                                    <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors duration-150">
                                        <Icon name="HelpCircle" size={16} className="text-muted-foreground" />
                                        <span className="font-body text-sm text-popover-foreground">Help</span>
                                    </button>

                                    <div className="border-t border-border my-2"></div>

                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-destructive hover:text-destructive-foreground transition-colors duration-150"
                                    >
                                        <Icon name="LogOut" size={16} />
                                        <span className="font-body text-sm">Sign out</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Click outside to close menu */}
            {showUserMenu && (
                <div
                    className="fixed inset-0 z-100"
                    onClick={() => setShowUserMenu(false)}
                />
            )}
        </header>
    );
};

export default NavigationHeader;