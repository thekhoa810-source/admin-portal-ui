import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Calendar as CalendarIcon,
  Plus,
  Search,
  Filter,
  Clock,
  User,
  Wrench,
  FileText,
  Upload
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface Ticket {
  id: string;
  robotId: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  issue: string;
  assigned: string;
  sla: string;
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: Date;
}

const mockTickets: Ticket[] = [
  { id: 'T001', robotId: 'R024', priority: 'critical', issue: 'Battery Module Failure', assigned: 'John Doe', sla: '2h remaining', status: 'in-progress', createdAt: new Date() },
  { id: 'T002', robotId: 'R089', priority: 'high', issue: 'LiDAR Sensor Degraded', assigned: 'Jane Smith', sla: '4h remaining', status: 'open', createdAt: new Date() },
  { id: 'T003', robotId: 'R142', priority: 'medium', issue: 'Left Wheel Vibration', assigned: 'Mike Johnson', sla: '1d remaining', status: 'in-progress', createdAt: new Date() },
  { id: 'T004', robotId: 'R067', priority: 'low', issue: 'Cosmetic Damage', assigned: 'Sarah Lee', sla: '3d remaining', status: 'open', createdAt: new Date() },
];

const componentHealth = [
  { name: 'Battery', healthy: 132, warning: 13, critical: 5 },
  { name: 'LiDAR', healthy: 140, warning: 8, critical: 2 },
  { name: 'Camera', healthy: 145, warning: 5, critical: 0 },
  { name: 'Motors', healthy: 135, warning: 12, critical: 3 },
  { name: 'Network', healthy: 148, warning: 2, critical: 0 },
];

const priorityColors = {
  low: 'bg-info',
  medium: 'bg-warning',
  high: 'bg-destructive',
  critical: 'bg-destructive',
};

export default function Maintenance() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [date, setDate] = useState<Date>();

  const healthyCount = 132;
  const warningCount = 13;
  const criticalCount = 5;
  const total = healthyCount + warningCount + criticalCount;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Maintenance Dashboard</h1>
          <p className="text-muted-foreground mt-1">Fleet health monitoring and ticket management</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Ticket
        </Button>
      </div>

      {/* Health Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Healthy</div>
                <div className="text-3xl font-bold mt-2">{healthyCount}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {((healthyCount / total) * 100).toFixed(0)}% of fleet
                </div>
              </div>
              <CheckCircle2 className="w-12 h-12 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Warning</div>
                <div className="text-3xl font-bold mt-2">{warningCount}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {((warningCount / total) * 100).toFixed(1)}% of fleet
                </div>
              </div>
              <AlertTriangle className="w-12 h-12 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Critical</div>
                <div className="text-3xl font-bold mt-2">{criticalCount}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {((criticalCount / total) * 100).toFixed(1)}% of fleet
                </div>
              </div>
              <XCircle className="w-12 h-12 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Critical Issues */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-destructive" />
              Critical Issues
            </CardTitle>
            <Badge variant="destructive">{criticalCount}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTickets.filter(t => t.priority === 'critical').map((ticket) => (
              <div key={ticket.id} className="flex items-start gap-4 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{ticket.robotId}</span>
                    <Badge variant="destructive" className="text-xs">{ticket.priority}</Badge>
                  </div>
                  <p className="text-sm font-medium">{ticket.issue}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {ticket.assigned}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      SLA: {ticket.sla}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button size="sm" variant="outline" onClick={() => setSelectedTicket(ticket)}>
                    View
                  </Button>
                  <Button size="sm" variant="destructive">
                    Disable Robot
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Component Health */}
      <Card>
        <CardHeader>
          <CardTitle>Component Health Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {componentHealth.map((component) => {
              const total = component.healthy + component.warning + component.critical;
              return (
                <div key={component.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{component.name}</span>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-success">{component.healthy} healthy</span>
                      <span className="text-warning">{component.warning} warning</span>
                      <span className="text-destructive">{component.critical} critical</span>
                    </div>
                  </div>
                  <div className="h-6 flex rounded-lg overflow-hidden">
                    <div 
                      className="bg-success" 
                      style={{ width: `${(component.healthy / total) * 100}%` }}
                    />
                    <div 
                      className="bg-warning" 
                      style={{ width: `${(component.warning / total) * 100}%` }}
                    />
                    <div 
                      className="bg-destructive" 
                      style={{ width: `${(component.critical / total) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Open Tickets Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Open Maintenance Tickets</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search tickets..." className="pl-9 w-64" />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket ID</TableHead>
                  <TableHead>Robot</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Issue</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>SLA</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-mono font-semibold">{ticket.id}</TableCell>
                    <TableCell>{ticket.robotId}</TableCell>
                    <TableCell>
                      <Badge className={priorityColors[ticket.priority]}>
                        {ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{ticket.issue}</TableCell>
                    <TableCell>{ticket.assigned}</TableCell>
                    <TableCell className="text-muted-foreground">{ticket.sla}</TableCell>
                    <TableCell>
                      <Badge variant={ticket.status === 'resolved' ? 'default' : 'secondary'}>
                        {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setSelectedTicket(ticket)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Maintenance Calendar */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Maintenance Schedule</CardTitle>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  {date ? format(date, 'PPP') : 'Select date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }, (_, i) => {
              const hasScheduled = i % 7 === 3 || i % 7 === 5;
              return (
                <div
                  key={i}
                  className={cn(
                    'aspect-square border rounded-lg p-2 text-center',
                    hasScheduled && 'bg-primary/10 border-primary/20'
                  )}
                >
                  <div className="text-sm font-semibold">{i + 1}</div>
                  {hasScheduled && (
                    <div className="text-xs text-primary mt-1">2 tasks</div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Ticket Detail Modal */}
      <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Maintenance Ticket Details - {selectedTicket?.id}</DialogTitle>
          </DialogHeader>
          
          {selectedTicket && (
            <Tabs defaultValue="details">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="diagnostics">Diagnostics</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Robot ID</div>
                    <div className="font-semibold">{selectedTicket.robotId}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Priority</div>
                    <Badge className={priorityColors[selectedTicket.priority]}>
                      {selectedTicket.priority}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Assigned To</div>
                    <div className="font-semibold">{selectedTicket.assigned}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">SLA</div>
                    <div className="font-semibold">{selectedTicket.sla}</div>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Issue Description</div>
                  <p className="text-sm bg-muted/50 p-3 rounded-lg">{selectedTicket.issue}</p>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Work Plan</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Diagnostics completed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Parts ordered</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span className="text-sm">Replacement scheduled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span className="text-sm">Testing & verification</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Add Update</div>
                  <Textarea placeholder="Enter work update..." rows={3} />
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" className="gap-2">
                      <Upload className="w-4 h-4" />
                      Attach Photo
                    </Button>
                    <Button size="sm">Post Update</Button>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button className="flex-1">Mark Resolved</Button>
                  <Button variant="destructive" className="flex-1">Escalate</Button>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="space-y-3">
                <div className="space-y-3">
                  <div className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs">
                      JD
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">John Doe</span>
                        <span className="text-xs text-muted-foreground">2 hours ago</span>
                      </div>
                      <p className="text-sm mt-1">Replacement battery module ordered. ETA: 24 hours</p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs">
                      SY
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">System</span>
                        <span className="text-xs text-muted-foreground">5 hours ago</span>
                      </div>
                      <p className="text-sm mt-1">Ticket assigned to John Doe</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="diagnostics" className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-2 bg-muted/50 rounded">
                    <span className="text-muted-foreground">Battery Voltage</span>
                    <span className="font-semibold text-destructive">11.2V (Low)</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted/50 rounded">
                    <span className="text-muted-foreground">Cell Health</span>
                    <span className="font-semibold text-destructive">58% (Critical)</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted/50 rounded">
                    <span className="text-muted-foreground">Charge Cycles</span>
                    <span className="font-semibold">876 / 1000</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted/50 rounded">
                    <span className="text-muted-foreground">Temperature</span>
                    <span className="font-semibold text-warning">45°C (High)</span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="text-sm font-semibold mb-2">Recommended Action</div>
                  <p className="text-sm bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                    Immediate battery replacement required. Module showing signs of degradation and thermal stress.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
