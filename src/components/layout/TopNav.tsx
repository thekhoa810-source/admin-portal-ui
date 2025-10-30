import { Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

export function TopNav() {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-card border-b border-border z-30 px-6">
      <div className="h-full flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Trung tâm quản lý Robot</h1>
          <p className="text-sm text-muted-foreground">Giám sát và kiểm soát Robot theo thời gian thực</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                >
                  5
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-popover">
              <div className="p-3 border-b border-border">
                <h3 className="font-semibold">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                <DropdownMenuItem className="p-3 flex-col items-start gap-1 cursor-pointer">
                  <div className="flex items-center gap-2 w-full">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                    <span className="font-medium text-sm">Robot #24: Battery Low</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Battery at 15% - needs charging</p>
                  <span className="text-xs text-muted-foreground">5 min ago</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="p-3 flex-col items-start gap-1 cursor-pointer">
                  <div className="flex items-center gap-2 w-full">
                    <div className="w-2 h-2 bg-warning rounded-full"></div>
                    <span className="font-medium text-sm">Robot #89: Sensor Error</span>
                  </div>
                  <p className="text-xs text-muted-foreground">LiDAR sensor degraded</p>
                  <span className="text-xs text-muted-foreground">12 min ago</span>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-primary-foreground" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-popover">
              <div className="p-2 border-b border-border">
                <p className="font-medium">Admin User</p>
                <p className="text-xs text-muted-foreground">admin@Tasco.vn</p>
              </div>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
