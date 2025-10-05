import React from 'react';
import Icon from '../AppIcon';

const BreadcrumbTrail = ({ items = [], className = '' }) => {
    // Default breadcrumb structure for admin pages
    const defaultItems = [
        { label: 'Admin', path: '/admin', isClickable: true },
    ];

    const breadcrumbItems = items?.length > 0 ? items : defaultItems;

    const handleNavigation = (path) => {
        if (path) {
            window.location.pathname = path;
        }
    };

    return (
        <nav
            className={`flex items-center space-x-2 text-sm font-caption ${className}`}
            aria-label="Breadcrumb navigation"
        >
            <ol className="flex items-center space-x-2">
                {breadcrumbItems?.map((item, index) => (
                    <li key={index} className="flex items-center space-x-2">
                        {index > 0 && (
                            <Icon
                                name="ChevronRight"
                                size={14}
                                className="text-muted-foreground"
                                aria-hidden="true"
                            />
                        )}

                        {item?.isClickable && item?.path ? (
                            <button
                                onClick={() => handleNavigation(item?.path)}
                                className="text-muted-foreground hover:text-foreground transition-colors duration-150 hover:underline"
                                aria-current={index === breadcrumbItems?.length - 1 ? 'page' : undefined}
                            >
                                {item?.label}
                            </button>
                        ) : (
                            <span
                                className={`
                  ${index === breadcrumbItems?.length - 1
                                        ? 'text-foreground font-medium'
                                        : 'text-muted-foreground'
                                    }
                `}
                                aria-current={index === breadcrumbItems?.length - 1 ? 'page' : undefined}
                            >
                                {item?.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default BreadcrumbTrail;