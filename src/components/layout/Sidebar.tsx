import { Home, Activity, Briefcase, BarChart3, Settings, ChevronLeft, Wrench, Store, Building2, Package, Megaphone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const menuItems = [
  { icon: Home, label: 'Tổng quan', path: '/' },
  { 
    icon: Activity, 
    label: 'Vận hành', 
    path: '/operations',
    subItems: [
      { label: 'Quản lý đội robot', path: '/operations' },
      { label: 'Điều khiển trực tiếp', path: '/operations/live' },
      { label: 'Cảnh báo & Sự cố', path: '/operations/alerts' },
    ]
  },
  { 
    icon: Briefcase, 
    label: 'Kinh doanh', 
    path: '/business',
    subItems: [
      { label: 'Quản lý nội dung', path: '/business' },
      { label: 'Trí tuệ AI', path: '/business/ai' },
      { label: 'Hành trình khách hàng', path: '/business/customers' },
    ]
  },
  { 
    icon: Building2, 
    label: 'Đối tác', 
    path: '/merchants',
    subItems: [
      { label: 'Danh sách đối tác', path: '/merchants' },
      { label: 'Quản lý cửa hàng', path: '/merchants/stores' },
      { label: 'Danh mục sản phẩm', path: '/merchants/products' },
      { label: 'Quản lý chiến dịch', path: '/merchants/campaigns' },
    ]
  },
  { icon: BarChart3, label: 'Phân tích', path: '/analytics' },
  { icon: Wrench, label: 'Bảo trì', path: '/maintenance' },
  { icon: Settings, label: 'Cài đặt', path: '/settings' },
];

export function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 z-40',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">TS</span>
              </div>
              <span className="text-sidebar-foreground font-semibold">Tasco</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 hover:bg-sidebar-accent rounded-lg transition-colors"
          >
            <ChevronLeft className={cn(
              'w-4 h-4 text-sidebar-foreground transition-transform',
              collapsed && 'rotate-180'
            )} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            const hasSubItems = 'subItems' in item && item.subItems;
            
            return (
              <div key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                    isActive 
                      ? 'bg-primary text-primary-foreground shadow-lg' 
                      : 'text-sidebar-foreground hover:bg-sidebar-accent',
                    collapsed && 'justify-center'
                  )}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </Link>
                
                {/* Sub-items */}
                {!collapsed && hasSubItems && isActive && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className={cn(
                          'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
                          location.pathname === subItem.path
                            ? 'bg-sidebar-accent text-sidebar-primary font-medium'
                            : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50'
                        )}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-current" />
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-sidebar-border">
            <div className="text-xs text-sidebar-foreground/60">
              Trạng thái: 145/150 Hoạt động
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}