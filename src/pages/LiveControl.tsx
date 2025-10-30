import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  AlertCircle, 
  Pause, 
  Play, 
  Home, 
  Camera,
  ZoomIn,
  ZoomOut,
  MapPin
} from 'lucide-react';
import { generateRobots, Robot, getFleetStatusCounts } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from 'sonner';

const statusColors = {
  working: 'bg-success',
  idle: 'bg-info',
  charging: 'bg-warning',
  error: 'bg-destructive',
  online: 'bg-success',
};

export default function LiveControl() {
  const [robots, setRobots] = useState<Robot[]>(() => generateRobots(150));
  const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [zoom, setZoom] = useState(1);

  const statusCounts = getFleetStatusCounts(robots);

  useEffect(() => {
    const interval = setInterval(() => {
      setRobots(prevRobots => {
        return prevRobots.map(robot => ({
          ...robot,
          position: {
            x: Math.max(0, Math.min(800, robot.position.x + (Math.random() - 0.5) * 10)),
            y: Math.max(0, Math.min(400, robot.position.y + (Math.random() - 0.5) * 10))
          }
        }));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleEmergencyStop = () => {
    toast.error('Emergency Stop Activated - All robots halted');
    setShowEmergencyDialog(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Live Control Center</h1>
          <p className="text-muted-foreground mt-1">Real-time fleet monitoring and control</p>
        </div>
        <Button 
          variant="destructive" 
          size="lg"
          onClick={() => setShowEmergencyDialog(true)}
          className="gap-2"
        >
          <AlertCircle className="w-5 h-5" />
          EMERGENCY STOP ALL
        </Button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Online</span>
              <Badge className="bg-success">{statusCounts.online}</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Working</span>
              <Badge className="bg-info">{statusCounts.working}</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Idle</span>
              <Badge variant="secondary">{statusCounts.idle}</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Charging</span>
              <Badge className="bg-warning">{statusCounts.charging}</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Error</span>
              <Badge variant="destructive">{statusCounts.error}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Command Map */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Command Map
              <Badge variant="outline" className="ml-auto">
                <span className="h-2 w-2 rounded-full bg-success animate-pulse mr-1" />
                Live
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative bg-muted/30 rounded-lg h-[500px] border overflow-hidden">
              <svg className="absolute inset-0 w-full h-full opacity-10">
                <defs>
                  <pattern id="grid-control" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid-control)" />
              </svg>

              {robots.map((robot) => (
                <div
                  key={robot.id}
                  onClick={() => setSelectedRobot(robot)}
                  className={`absolute group cursor-pointer transition-all ${
                    selectedRobot?.id === robot.id ? 'scale-150 z-10' : 'hover:scale-125'
                  }`}
                  style={{
                    left: `${(robot.position.x / 800) * 100}%`,
                    top: `${(robot.position.y / 500) * 100}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className={`h-4 w-4 rounded-full border-2 border-background ${
                    robot.status === 'working' ? 'bg-info animate-pulse' :
                    robot.status === 'idle' ? 'bg-success' :
                    robot.status === 'charging' ? 'bg-warning' :
                    robot.status === 'error' ? 'bg-destructive' :
                    'bg-muted-foreground'
                  }`}>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono whitespace-nowrap">
                      {robot.id}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Robot Details Panel */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Robot Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedRobot ? (
              <div className="space-y-4">
                {/* Robot Info */}
                <div className="text-center pb-4 border-b border-border">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-primary">{selectedRobot.id}</span>
                  </div>
                  <h3 className="font-semibold text-lg">{selectedRobot.name}</h3>
                  <Badge className={cn('mt-2', statusColors[selectedRobot.status])}>
                    {selectedRobot.status.toUpperCase()}
                  </Badge>
                </div>

                {/* Battery */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Battery</span>
                    <span className="text-sm text-muted-foreground">{selectedRobot.battery}%</span>
                  </div>
                  <Progress value={selectedRobot.battery} className="h-2" />
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Location:</span>
                  <span className="text-muted-foreground">{selectedRobot.location}</span>
                </div>

                {/* Task */}
                <div>
                  <span className="text-sm font-medium">Current Task:</span>
                  <p className="text-sm text-muted-foreground mt-1">{selectedRobot.task}</p>
                </div>

                {/* Quick Actions */}
                <div className="space-y-2 pt-4 border-t border-border">
                  <p className="text-sm font-medium mb-3">Quick Actions</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Pause className="w-4 h-4" />
                      Pause
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Play className="w-4 h-4" />
                      Resume
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Home className="w-4 h-4" />
                      Return
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Camera className="w-4 h-4" />
                      Camera
                    </Button>
                  </div>
                </div>

                {/* Live Stats */}
                <div className="space-y-2 pt-4 border-t border-border">
                  <p className="text-sm font-medium mb-3">Live Stats</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Uptime Today</span>
                      <span className="font-medium">{selectedRobot.uptime.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tasks Completed</span>
                      <span className="font-medium">{Math.floor(Math.random() * 20 + 10)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Distance Traveled</span>
                      <span className="font-medium">{(Math.random() * 5 + 2).toFixed(1)} km</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>Select a robot on the map to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Emergency Stop Dialog */}
      <AlertDialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="w-6 h-6" />
              Emergency Stop Confirmation
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will immediately halt all 150 robots in the fleet. This action should only be used in emergency situations.
              Are you sure you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleEmergencyStop} className="bg-destructive hover:bg-destructive/90">
              Execute Emergency Stop
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
