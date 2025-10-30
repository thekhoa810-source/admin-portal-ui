import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  Download, 
  Upload, 
  Plus,
  Search,
  MoreVertical,
  Camera,
  Send,
  Activity,
  FileText
} from 'lucide-react';
import { generateRobots, Robot } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";

const statusBadgeVariants = {
  online: 'bg-success',
  working: 'bg-info',
  idle: 'bg-muted',
  charging: 'bg-warning',
  error: 'bg-destructive',
};

export default function FleetManagement() {
  const [robots] = useState<Robot[]>(() => generateRobots(150));
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedRobots, setSelectedRobots] = useState<Set<string>>(new Set());

  const filteredRobots = robots.filter(robot => {
    const matchesSearch = robot.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         robot.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || robot.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const toggleRobotSelection = (robotId: string) => {
    const newSelection = new Set(selectedRobots);
    if (newSelection.has(robotId)) {
      newSelection.delete(robotId);
    } else {
      newSelection.add(robotId);
    }
    setSelectedRobots(newSelection);
  };

  const avgUptime = robots.reduce((sum, r) => sum + r.uptime, 0) / robots.length;
  const avgBattery = robots.reduce((sum, r) => sum + r.battery, 0) / robots.length;
  const activeTasks = robots.filter(r => r.status === 'working').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fleet Management</h1>
          <p className="text-muted-foreground mt-1">150 robots across 3 showrooms</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Robot
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="outline" className="gap-2">
            <Upload className="w-4 h-4" />
            Import
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Robots</div>
            <div className="text-2xl font-bold mt-1">150</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Avg Uptime</div>
            <div className="text-2xl font-bold mt-1">{avgUptime.toFixed(1)}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Avg Battery</div>
            <div className="text-2xl font-bold mt-1">{avgBattery.toFixed(0)}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Active Tasks</div>
            <div className="text-2xl font-bold mt-1">{activeTasks}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="working">Working</SelectItem>
                <SelectItem value="idle">Idle</SelectItem>
                <SelectItem value="charging">Charging</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedRobots.size > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{selectedRobots.size} robots selected</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">Pause</Button>
                <Button size="sm" variant="outline">Resume</Button>
                <Button size="sm" variant="outline">Return Home</Button>
                <Button size="sm" variant="outline">Force Charge</Button>
                <Button size="sm" variant="ghost" onClick={() => setSelectedRobots(new Set())}>
                  Clear
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Robot Fleet</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox />
                  </TableHead>
                  <TableHead>Robot ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Battery</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Uptime</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRobots.slice(0, 20).map((robot) => (
                  <TableRow key={robot.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRobots.has(robot.id)}
                        onCheckedChange={() => toggleRobotSelection(robot.id)}
                      />
                    </TableCell>
                    <TableCell className="font-mono font-semibold">{robot.id}</TableCell>
                    <TableCell>{robot.name}</TableCell>
                    <TableCell>
                      <Badge className={statusBadgeVariants[robot.status]}>
                        {robot.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{robot.location}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={robot.battery} className="h-2 w-20" />
                        <span className="text-sm text-muted-foreground">{robot.battery}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-32 truncate">
                      {robot.task}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{robot.uptime.toFixed(1)}%</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <FileText className="w-4 h-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Camera className="w-4 h-4" />
                            View Camera
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Send className="w-4 h-4" />
                            Send Command
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Activity className="w-4 h-4" />
                            Run Diagnostics
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
            <div>Showing 1-20 of {filteredRobots.length}</div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
