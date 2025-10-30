import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, CheckCircle, XCircle, Clock, Search, Filter } from 'lucide-react';

interface Alert {
  id: string;
  robotId: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
  status: 'open' | 'investigating' | 'resolved';
  assignedTo?: string;
}

const mockAlerts: Alert[] = [
  { id: 'A001', robotId: 'R089', severity: 'critical', title: 'Battery Critical', description: 'Battery level at 5%, robot stopped', timestamp: '2025-10-29 14:45', status: 'investigating', assignedTo: 'Tech Team A' },
  { id: 'A002', robotId: 'R024', severity: 'critical', title: 'LiDAR Malfunction', description: 'LiDAR sensor not responding', timestamp: '2025-10-29 14:30', status: 'open' },
  { id: 'A003', robotId: 'R012', severity: 'warning', title: 'High Temperature', description: 'Motor temperature at 78°C', timestamp: '2025-10-29 14:15', status: 'investigating', assignedTo: 'Tech Team B' },
  { id: 'A004', robotId: 'R045', severity: 'warning', title: 'Network Unstable', description: 'Intermittent connection loss', timestamp: '2025-10-29 13:50', status: 'open' },
  { id: 'A005', robotId: 'R078', severity: 'info', title: 'Scheduled Maintenance', description: 'Due for routine check', timestamp: '2025-10-29 13:30', status: 'resolved' },
];

export default function AlertsIncidents() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAlerts = mockAlerts.filter(alert => {
    const matchSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchStatus = filterStatus === 'all' || alert.status === filterStatus;
    const matchSearch = alert.robotId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       alert.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSeverity && matchStatus && matchSearch;
  });

  const criticalCount = mockAlerts.filter(a => a.severity === 'critical' && a.status !== 'resolved').length;
  const warningCount = mockAlerts.filter(a => a.severity === 'warning' && a.status !== 'resolved').length;
  const resolvedCount = mockAlerts.filter(a => a.status === 'resolved').length;

  const getSeverityBadge = (severity: string) => {
    const variants = {
      critical: 'destructive',
      warning: 'default',
      info: 'secondary'
    } as const;
    return variants[severity as keyof typeof variants] || 'default';
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      open: 'outline',
      investigating: 'default',
      resolved: 'secondary'
    } as const;
    return variants[status as keyof typeof variants] || 'outline';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Alerts & Incidents</h1>
        <p className="text-muted-foreground">Real-time monitoring and issue management</p>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <XCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{criticalCount}</div>
            <p className="text-xs text-muted-foreground">Requires immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{warningCount}</div>
            <p className="text-xs text-muted-foreground">Monitor closely</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{resolvedCount}</div>
            <p className="text-xs text-muted-foreground">Successfully handled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Response</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 min</div>
            <p className="text-xs text-muted-foreground">Response time</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by Robot ID or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="info">Info</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="investigating">Investigating</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Incidents ({filteredAlerts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Alert ID</TableHead>
                <TableHead>Robot</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlerts.map((alert) => (
                <TableRow key={alert.id} className="hover:bg-muted/50 cursor-pointer">
                  <TableCell className="font-mono">{alert.id}</TableCell>
                  <TableCell className="font-medium">{alert.robotId}</TableCell>
                  <TableCell>
                    <Badge variant={getSeverityBadge(alert.severity)}>
                      {alert.severity.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>{alert.title}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadge(alert.status)}>
                      {alert.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{alert.timestamp}</TableCell>
                  <TableCell>{alert.assignedTo || '-'}</TableCell>
                  <TableCell>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedAlert(alert)}
                    >
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alert Detail Modal */}
      <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              Alert Details - {selectedAlert?.id}
            </DialogTitle>
          </DialogHeader>
          {selectedAlert && (
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="actions">Actions</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Robot ID</p>
                    <p className="font-medium">{selectedAlert.robotId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Severity</p>
                    <Badge variant={getSeverityBadge(selectedAlert.severity)}>
                      {selectedAlert.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge variant={getStatusBadge(selectedAlert.status)}>
                      {selectedAlert.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Timestamp</p>
                    <p className="font-medium">{selectedAlert.timestamp}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-medium">{selectedAlert.description}</p>
                  </div>
                  {selectedAlert.assignedTo && (
                    <div className="col-span-2">
                      <p className="text-sm text-muted-foreground">Assigned To</p>
                      <p className="font-medium">{selectedAlert.assignedTo}</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="timeline" className="space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-destructive mt-2" />
                    <div>
                      <p className="font-medium">Alert Created</p>
                      <p className="text-sm text-muted-foreground">{selectedAlert.timestamp}</p>
                    </div>
                  </div>
                  {selectedAlert.status === 'investigating' && (
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div>
                        <p className="font-medium">Investigation Started</p>
                        <p className="text-sm text-muted-foreground">Assigned to {selectedAlert.assignedTo}</p>
                      </div>
                    </div>
                  )}
                  {selectedAlert.status === 'resolved' && (
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-success mt-2" />
                      <div>
                        <p className="font-medium">Alert Resolved</p>
                        <p className="text-sm text-muted-foreground">Issue fixed successfully</p>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="actions" className="space-y-4">
                <div className="flex flex-col gap-3">
                  <Button>Assign to Technician</Button>
                  <Button variant="outline">Send to Robot</Button>
                  <Button variant="outline">View Robot Camera</Button>
                  <Button variant="outline">Run Diagnostics</Button>
                  {selectedAlert.status !== 'resolved' && (
                    <Button variant="default">Mark as Resolved</Button>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
