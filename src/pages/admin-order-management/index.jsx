import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/ui/AdminSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import OrderFilters from './components/OrderFilters';
import OrdersTable from './components/OrdersTable';
import OrderDetailsModal from './components/OrderDetailsModal';
import OrderStats from './components/OrderStats';
import Button from '../../components/ui/Button';


const AdminOrderManagement = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showOrderDetails, setShowOrderDetails] = useState(false);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [currentFilters, setCurrentFilters] = useState({});

    // Mock data for orders
    const mockOrders = [
        {
            id: 'ORD-001',
            orderNumber: '2024001',
            customerName: 'Sarah Johnson',
            customerPhone: '+1 (555) 123-4567',
            customerEmail: 'sarah.johnson@email.com',
            orderType: 'custom',
            status: 'pending',
            orderDate: '2024-10-04T10:30:00Z',
            deliveryDate: '2024-10-06T14:00:00Z',
            deliveryTime: '14:00',
            deliveryMethod: 'delivery',
            deliveryAddress: '123 Main Street, Apartment 4B, New York, NY 10001',
            total: 89.99,
            subtotal: 75.99,
            deliveryFee: 8.00,
            tax: 6.00,
            paymentStatus: 'paid',
            isUrgent: true,
            needsApproval: true,
            cakeImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
            cakeType: 'Custom Birthday Cake',
            items: [
                {
                    name: 'Custom Birthday Cake',
                    quantity: 1,
                    price: 75.99,
                    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
                    customizations: {
                        'Flavor': 'Chocolate with Vanilla Buttercream',
                        'Size': '8 inch round',
                        'Design': 'Pink roses with gold accents',
                        'Message': 'Happy 25th Birthday Sarah!'
                    },
                    specialInstructions: 'Please make roses extra detailed'
                }
            ],
            timeline: [
                { action: 'Order placed', timestamp: '2024-10-04T10:30:00Z' },
                { action: 'Payment confirmed', timestamp: '2024-10-04T10:32:00Z' },
                { action: 'Order confirmed', timestamp: '2024-10-04T11:00:00Z' }
            ]
        },
        {
            id: 'ORD-002',
            orderNumber: '2024002',
            customerName: 'Michael Chen',
            customerPhone: '+1 (555) 234-5678',
            customerEmail: 'michael.chen@email.com',
            orderType: 'ready-made',
            status: 'in-production',
            orderDate: '2024-10-04T09:15:00Z',
            deliveryDate: '2024-10-05T16:30:00Z',
            deliveryTime: '16:30',
            deliveryMethod: 'pickup',
            total: 45.99,
            subtotal: 42.99,
            deliveryFee: 0.00,
            tax: 3.00,
            paymentStatus: 'paid',
            isUrgent: false,
            needsApproval: false,
            cakeImage: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400',
            cakeType: 'Chocolate Fudge Cake',
            items: [
                {
                    name: 'Chocolate Fudge Cake',
                    quantity: 1,
                    price: 42.99,
                    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400'
                }
            ],
            timeline: [
                { action: 'Order placed', timestamp: '2024-10-04T09:15:00Z' },
                { action: 'Payment confirmed', timestamp: '2024-10-04T09:17:00Z' },
                { action: 'Production started', timestamp: '2024-10-04T12:00:00Z' }
            ]
        },
        {
            id: 'ORD-003',
            orderNumber: '2024003',
            customerName: 'Emily Rodriguez',
            customerPhone: '+1 (555) 345-6789',
            customerEmail: 'emily.rodriguez@email.com',
            orderType: 'bento',
            status: 'ready',
            orderDate: '2024-10-03T14:20:00Z',
            deliveryDate: '2024-10-04T18:00:00Z',
            deliveryTime: '18:00',
            deliveryMethod: 'delivery',
            deliveryAddress: '456 Oak Avenue, Suite 12, Brooklyn, NY 11201',
            total: 32.99,
            subtotal: 27.99,
            deliveryFee: 3.00,
            tax: 2.00,
            paymentStatus: 'paid',
            isUrgent: false,
            needsApproval: false,
            cakeImage: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400',
            cakeType: 'Strawberry Bento Cake',
            items: [
                {
                    name: 'Strawberry Bento Cake',
                    quantity: 2,
                    price: 13.99,
                    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400'
                }
            ],
            timeline: [
                { action: 'Order placed', timestamp: '2024-10-03T14:20:00Z' },
                { action: 'Payment confirmed', timestamp: '2024-10-03T14:22:00Z' },
                { action: 'Production completed', timestamp: '2024-10-04T16:30:00Z' }
            ]
        },
        {
            id: 'ORD-004',
            orderNumber: '2024004',
            customerName: 'David Thompson',
            customerPhone: '+1 (555) 456-7890',
            customerEmail: 'david.thompson@email.com',
            orderType: 'custom',
            status: 'delivered',
            orderDate: '2024-10-02T11:45:00Z',
            deliveryDate: '2024-10-04T12:00:00Z',
            deliveryTime: '12:00',
            deliveryMethod: 'delivery',
            deliveryAddress: '789 Pine Street, Floor 3, Manhattan, NY 10002',
            total: 125.99,
            subtotal: 110.99,
            deliveryFee: 10.00,
            tax: 5.00,
            paymentStatus: 'paid',
            isUrgent: false,
            needsApproval: false,
            cakeImage: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400',
            cakeType: 'Wedding Anniversary Cake',
            items: [
                {
                    name: 'Wedding Anniversary Cake',
                    quantity: 1,
                    price: 110.99,
                    image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400',
                    customizations: {
                        'Flavor': 'Red Velvet with Cream Cheese Frosting',
                        'Size': '10 inch round',
                        'Design': 'White roses with silver details',
                        'Message': 'Happy 10th Anniversary!'
                    }
                }
            ],
            timeline: [
                { action: 'Order placed', timestamp: '2024-10-02T11:45:00Z' },
                { action: 'Payment confirmed', timestamp: '2024-10-02T11:47:00Z' },
                { action: 'Design approved', timestamp: '2024-10-02T15:30:00Z' },
                { action: 'Production started', timestamp: '2024-10-03T09:00:00Z' },
                { action: 'Out for delivery', timestamp: '2024-10-04T11:30:00Z' },
                { action: 'Delivered', timestamp: '2024-10-04T12:15:00Z' }
            ]
        },
        {
            id: 'ORD-005',
            orderNumber: '2024005',
            customerName: 'Lisa Wang',
            customerPhone: '+1 (555) 567-8901',
            customerEmail: 'lisa.wang@email.com',
            orderType: 'ready-made',
            status: 'out-for-delivery',
            orderDate: '2024-10-04T08:30:00Z',
            deliveryDate: '2024-10-04T19:00:00Z',
            deliveryTime: '19:00',
            deliveryMethod: 'delivery',
            deliveryAddress: '321 Elm Street, Unit 8A, Queens, NY 11375',
            total: 38.99,
            subtotal: 34.99,
            deliveryFee: 2.00,
            tax: 2.00,
            paymentStatus: 'paid',
            isUrgent: false,
            needsApproval: false,
            cakeImage: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400',
            cakeType: 'Vanilla Cupcakes',
            items: [
                {
                    name: 'Vanilla Cupcakes (6-pack)',
                    quantity: 1,
                    price: 34.99,
                    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400'
                }
            ],
            timeline: [
                { action: 'Order placed', timestamp: '2024-10-04T08:30:00Z' },
                { action: 'Payment confirmed', timestamp: '2024-10-04T08:32:00Z' },
                { action: 'Production completed', timestamp: '2024-10-04T17:00:00Z' },
                { action: 'Out for delivery', timestamp: '2024-10-04T18:30:00Z' }
            ]
        }
    ];

    // Mock stats data
    const mockStats = {
        totalOrders: 156,
        pendingOrders: 12,
        inProduction: 8,
        readyForDelivery: 5,
        todayRevenue: 2847,
        customOrders: 23
    };

    // Mock user data
    const mockUser = {
        name: 'Admin User',
        email: 'admin@cuppiecake.com',
        role: 'Administrator'
    };

    useEffect(() => {
        setFilteredOrders(mockOrders);
    }, []);

    const breadcrumbItems = [
        { label: 'Admin', path: '/admin-dashboard', isClickable: true },
        { label: 'Order Management', path: '/admin-order-management', isClickable: false }
    ];

    const handleFiltersChange = (filters) => {
        setCurrentFilters(filters);
        let filtered = [...mockOrders];

        // Apply search filter
        if (filters?.search) {
            const searchTerm = filters?.search?.toLowerCase();
            filtered = filtered?.filter(order =>
                order?.orderNumber?.toLowerCase()?.includes(searchTerm) ||
                order?.customerName?.toLowerCase()?.includes(searchTerm) ||
                order?.customerPhone?.includes(searchTerm)
            );
        }

        // Apply status filter
        if (filters?.status) {
            filtered = filtered?.filter(order => order?.status === filters?.status);
        }

        // Apply order type filter
        if (filters?.orderType) {
            filtered = filtered?.filter(order => order?.orderType === filters?.orderType);
        }

        // Apply delivery method filter
        if (filters?.deliveryMethod) {
            filtered = filtered?.filter(order => order?.deliveryMethod === filters?.deliveryMethod);
        }

        // Apply date range filter
        if (filters?.dateRange && filters?.dateRange !== 'all') {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow?.setDate(tomorrow?.getDate() + 1);

            switch (filters?.dateRange) {
                case 'today':
                    filtered = filtered?.filter(order => {
                        const orderDate = new Date(order.deliveryDate);
                        return orderDate?.toDateString() === today?.toDateString();
                    });
                    break;
                case 'tomorrow':
                    filtered = filtered?.filter(order => {
                        const orderDate = new Date(order.deliveryDate);
                        return orderDate?.toDateString() === tomorrow?.toDateString();
                    });
                    break;
                // Add more date range filters as needed
            }
        }

        setFilteredOrders(filtered);
    };

    const handleClearFilters = () => {
        setFilteredOrders(mockOrders);
    };

    const handleOrderSelect = (orderId) => {
        console.log('Order selected:', orderId);
    };

    const handleBulkAction = (action, orderIds) => {
        console.log('Bulk action:', action, 'for orders:', orderIds);
    };

    const handleStatusUpdate = (orderId, newStatus) => {
        console.log('Update status for order:', orderId, 'to:', newStatus);
        // Update order status in real application
    };

    const handleViewDetails = (order) => {
        setSelectedOrder(order);
        setShowOrderDetails(true);
    };

    const handleLogout = () => {
        console.log('Admin logout');
        // Handle logout logic
    };

    return (
        <div className="min-h-screen bg-background">
            <AdminSidebar
                isCollapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
            />
            <NavigationHeader
                user={mockUser}
                onLogout={handleLogout}
                sidebarCollapsed={sidebarCollapsed}
            />
            <main className={`
        transition-all duration-300 ease-smooth pt-16
        ${sidebarCollapsed ? 'ml-16' : 'ml-64'}
      `}>
                <div className="p-6">
                    {/* Page Header */}
                    <div className="mb-6">
                        <BreadcrumbTrail items={breadcrumbItems} className="mb-4" />
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="font-heading font-medium text-3xl text-foreground">
                                    Order Management
                                </h1>
                                <p className="font-body text-muted-foreground mt-1">
                                    Process, track, and fulfill customer orders efficiently
                                </p>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Button
                                    variant="outline"
                                    iconName="Download"
                                    iconPosition="left"
                                >
                                    Export Orders
                                </Button>
                                <Button
                                    variant="outline"
                                    iconName="Printer"
                                    iconPosition="left"
                                >
                                    Print Reports
                                </Button>
                                <Button
                                    iconName="RefreshCw"
                                    iconPosition="left"
                                    onClick={() => window.location?.reload()}
                                >
                                    Refresh
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Order Statistics */}
                    <OrderStats stats={mockStats} />

                    {/* Filters */}
                    <OrderFilters
                        onFiltersChange={handleFiltersChange}
                        onClearFilters={handleClearFilters}
                    />

                    {/* Orders Table */}
                    <OrdersTable
                        orders={filteredOrders}
                        onOrderSelect={handleOrderSelect}
                        onBulkAction={handleBulkAction}
                        onStatusUpdate={handleStatusUpdate}
                        onViewDetails={handleViewDetails}
                    />

                    {/* Order Details Modal */}
                    <OrderDetailsModal
                        order={selectedOrder}
                        isOpen={showOrderDetails}
                        onClose={() => setShowOrderDetails(false)}
                        onStatusUpdate={handleStatusUpdate}
                    />
                </div>
            </main>
        </div>
    );
};

export default AdminOrderManagement;