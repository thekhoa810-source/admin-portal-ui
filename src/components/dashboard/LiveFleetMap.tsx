import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Robot } from '@/lib/mockData';
import { cn } from '@/lib/utils';

interface LiveFleetMapProps {
  robots: Robot[];
}

const statusColors = {
  working: 'bg-success',
  idle: 'bg-info',
  charging: 'bg-warning',
  error: 'bg-destructive',
  online: 'bg-success',
};

export function LiveFleetMap({ robots }: LiveFleetMapProps) {
  const statusCounts = {
    working: robots.filter(r => r.status === 'working').length,
    idle: robots.filter(r => r.status === 'idle').length,
    charging: robots.filter(r => r.status === 'charging').length,
    error: robots.filter(r => r.status === 'error').length,
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Bản đồ tất cả robot</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Vị trí robot theo thời gian thực</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-slow"></div>
            <span className="text-xs text-muted-foreground">Trực tiếp</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Map Canvas */}
        <div className="relative bg-muted/30 rounded-lg border border-border h-80 overflow-hidden">
          {/* Grid background */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          />
          
          {/* Robot dots */}
          {robots.slice(0, 50).map((robot) => (
            <div
              key={robot.id}
              className="absolute group cursor-pointer"
              style={{
                left: `${(robot.position.x / 800) * 100}%`,
                top: `${(robot.position.y / 400) * 100}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className={cn(
                'w-3 h-3 rounded-full transition-all duration-200',
                statusColors[robot.status],
                robot.status === 'working' && 'animate-pulse-slow'
              )} />
              
              {/* Tooltip */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <div className="bg-popover text-popover-foreground px-3 py-2 rounded-lg shadow-lg text-xs whitespace-nowrap border border-border">
                  <div className="font-semibold">{robot.id} - {robot.name}</div>
                  <div className="text-muted-foreground">{robot.task}</div>
                  <div className="text-muted-foreground">Battery: {robot.battery}%</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-sm text-muted-foreground">Working ({statusCounts.working})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-info rounded-full"></div>
            <span className="text-sm text-muted-foreground">Idle ({statusCounts.idle})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-sm text-muted-foreground">Charging ({statusCounts.charging})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-destructive rounded-full"></div>
            <span className="text-sm text-muted-foreground">Error ({statusCounts.error})</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
