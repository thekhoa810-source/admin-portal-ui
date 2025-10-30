import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Briefcase, Search, Plus, Building2, TrendingUp, DollarSign,
  FileText, Eye, Edit, Users, Store, Shield
} from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface MerchantData {
  id: string;
  name: string;
  type: 'direct' | 'franchise' | 'partner';
  stores: number;
  status: 'active' | 'pending' | 'suspended';
  contractStart: string;
  contractEnd: string;
  commission: number;
  monthlyRevenue: number;
  totalRevenue: number;
  region: string;
}

const mockMerchants: MerchantData[] = [
  {
    id: 'MR001',
    name: 'Tasco Direct',
    type: 'direct',
    stores: 8,
    status: 'active',
    contractStart: '2024-01-01',
    contractEnd: '2029-12-31',
    commission: 0,
    monthlyRevenue: 8500000,
    totalRevenue: 85000000,
    region: 'North Vietnam'
  },
  {
    id: 'MR002',
    name: 'Partner Auto Group',
    type: 'franchise',
    stores: 5,
    status: 'active',
    contractStart: '2024-03-15',
    contractEnd: '2027-03-14',
    commission: 12,
    monthlyRevenue: 3200000,
    totalRevenue: 19200000,
    region: 'Central Vietnam'
  },
  {
    id: 'MR003',
    name: 'Mekong Motors',
    type: 'partner',
    stores: 4,
    status: 'active',
    contractStart: '2024-02-01',
    contractEnd: '2026-01-31',
    commission: 15,
    monthlyRevenue: 1800000,
    totalRevenue: 12600000,
    region: 'South Vietnam'
  },
  {
    id: 'MR004',
    name: 'Highland Auto',
    type: 'franchise',
    stores: 3,
    status: 'pending',
    contractStart: '2025-01-01',
    contractEnd: '2028-12-31',
    commission: 12,
    monthlyRevenue: 0,
    totalRevenue: 0,
    region: 'Highland Region'
  },
];

const accessLevels = [
  { level: 'Full Admin', description: 'Complete system access', count: 2 },
  { level: 'Store Manager', description: 'Store-level management', count: 15 },
  { level: 'Sales Staff', description: 'Customer interaction only', count: 85 },
  { level: 'View Only', description: 'Read-only access', count: 24 },
];

export default function MerchantManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMerchant, setSelectedMerchant] = useState<MerchantData | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredMerchants = mockMerchants.filter(merchant =>
    merchant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    merchant.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'direct': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'franchise': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'partner': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'suspended': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const openMerchantDetails = (merchant: MerchantData) => {
    setSelectedMerchant(merchant);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Briefcase className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Merchant Management</h1>
            <p className="text-muted-foreground">Manage partners and franchise network</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Merchant
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Merchants</p>
                <p className="text-2xl font-bold">18</p>
              </div>
              <Building2 className="w-8 h-8 text-primary/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">+2 this quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Partners</p>
                <p className="text-2xl font-bold">16</p>
              </div>
              <Users className="w-8 h-8 text-green-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">88.9% active rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Stores</p>
                <p className="text-2xl font-bold">24</p>
              </div>
              <Store className="w-8 h-8 text-blue-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Network coverage</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">$13.5M</p>
              </div>
              <DollarSign className="w-8 h-8 text-purple-500/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">+18% vs last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Merchant Partners</CardTitle>
            <div className="flex gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search merchants..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredMerchants.map((merchant) => (
              <Card key={merchant.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{merchant.name}</h3>
                          <Badge variant="outline" className={getTypeColor(merchant.type)}>
                            {merchant.type}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(merchant.status)}>
                            {merchant.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{merchant.region}</span>
                          <span>•</span>
                          <span>{merchant.stores} stores</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="text-muted-foreground">Commission</p>
                        <p className="font-semibold">{merchant.commission}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Monthly Revenue</p>
                        <p className="font-semibold">${(merchant.monthlyRevenue / 1000000).toFixed(1)}M</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Total Revenue</p>
                        <p className="font-semibold text-green-500">${(merchant.totalRevenue / 1000000).toFixed(1)}M</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Contract End</p>
                        <p className="font-semibold">{new Date(merchant.contractEnd).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openMerchantDetails(merchant)}
                        className="gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Access Control Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Access Control Levels
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {accessLevels.map((level, idx) => (
              <div key={idx} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{level.level}</h4>
                  <Badge variant="secondary">{level.count}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{level.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Merchant Details Modal */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              {selectedMerchant?.name}
            </DialogTitle>
          </DialogHeader>

          {selectedMerchant && (
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="contract">Contract</TabsTrigger>
                <TabsTrigger value="financial">Financial</TabsTrigger>
                <TabsTrigger value="access">Access Control</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Merchant Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Merchant ID:</span>
                        <span className="font-semibold">{selectedMerchant.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <Badge variant="outline" className={getTypeColor(selectedMerchant.type)}>
                          {selectedMerchant.type}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Region:</span>
                        <span className="font-semibold">{selectedMerchant.region}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Stores:</span>
                        <span className="font-semibold">{selectedMerchant.stores}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Performance</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Revenue Target</span>
                          <span className="font-semibold">85%</span>
                        </div>
                        <Progress value={85} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Customer Satisfaction</span>
                          <span className="font-semibold">92%</span>
                        </div>
                        <Progress value={92} />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Revenue Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">${(selectedMerchant.monthlyRevenue / 1000000).toFixed(1)}M</p>
                        <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">${(selectedMerchant.totalRevenue / 1000000).toFixed(1)}M</p>
                        <p className="text-sm text-muted-foreground">Total Revenue</p>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold text-green-500">+18%</p>
                        <p className="text-sm text-muted-foreground">Growth Rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contract">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Contract Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Contract Start Date</p>
                        <p className="font-semibold">{new Date(selectedMerchant.contractStart).toLocaleDateString()}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Contract End Date</p>
                        <p className="font-semibold">{new Date(selectedMerchant.contractEnd).toLocaleDateString()}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Commission Rate</p>
                        <p className="font-semibold text-lg">{selectedMerchant.commission}%</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Contract Type</p>
                        <Badge className={getTypeColor(selectedMerchant.type)}>{selectedMerchant.type}</Badge>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <p className="text-sm font-medium mb-2">Contract Terms</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Exclusive territory rights for {selectedMerchant.region}</li>
                        <li>• Quarterly performance reviews</li>
                        <li>• Marketing support and co-branding</li>
                        <li>• Training and certification programs</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="financial">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      Financial Reports
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Month</TableHead>
                          <TableHead>Revenue</TableHead>
                          <TableHead>Commission</TableHead>
                          <TableHead>Payment Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>November 2024</TableCell>
                          <TableCell>${(selectedMerchant.monthlyRevenue / 1000000).toFixed(1)}M</TableCell>
                          <TableCell>${((selectedMerchant.monthlyRevenue * selectedMerchant.commission) / 100000).toFixed(0)}K</TableCell>
                          <TableCell><Badge className="bg-green-500/10 text-green-500">Paid</Badge></TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>October 2024</TableCell>
                          <TableCell>${(selectedMerchant.monthlyRevenue * 0.95 / 1000000).toFixed(1)}M</TableCell>
                          <TableCell>${((selectedMerchant.monthlyRevenue * 0.95 * selectedMerchant.commission) / 100000).toFixed(0)}K</TableCell>
                          <TableCell><Badge className="bg-green-500/10 text-green-500">Paid</Badge></TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>September 2024</TableCell>
                          <TableCell>${(selectedMerchant.monthlyRevenue * 0.88 / 1000000).toFixed(1)}M</TableCell>
                          <TableCell>${((selectedMerchant.monthlyRevenue * 0.88 * selectedMerchant.commission) / 100000).toFixed(0)}K</TableCell>
                          <TableCell><Badge className="bg-green-500/10 text-green-500">Paid</Badge></TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="access">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Access Control Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <p className="font-medium mb-2">Permissions</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Store Management</span>
                            <Badge className="bg-green-500/10 text-green-500">Granted</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Robot Configuration</span>
                            <Badge className="bg-green-500/10 text-green-500">Granted</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Financial Reports</span>
                            <Badge className="bg-green-500/10 text-green-500">Granted</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">System Settings</span>
                            <Badge className="bg-red-500/10 text-red-500">Denied</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="font-medium mb-2">Active Users</p>
                        <p className="text-sm text-muted-foreground">12 users with various access levels</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
