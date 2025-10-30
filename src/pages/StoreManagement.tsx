import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Store, Search, Plus, MapPin, Users, Package, TrendingUp, 
  Activity, Edit, Eye, BarChart3, Map, Flame
} from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from '@/components/ui/progress';

interface StoreData {
  id: string;
  name: string;
  location: string;
  merchant: string;
  status: 'active' | 'maintenance' | 'closed';
  robots: number;
  products: number;
  dailyVisitors: number;
  conversionRate: number;
  revenue: number;
  floorPlan: string;
}

const mockStores: StoreData[] = [
  {
    id: 'ST001',
    name: 'Tasco Hanoi Flagship',
    location: 'Hanoi, Vietnam',
    merchant: 'Tasco Direct',
    status: 'active',
    robots: 12,
    products: 8,
    dailyVisitors: 245,
    conversionRate: 4.8,
    revenue: 1250000,
    floorPlan: 'Floor 1: Main Showroom (800m²)'
  },
  {
    id: 'ST002',
    name: 'Tasco HCMC Central',
    location: 'Ho Chi Minh City, Vietnam',
    merchant: 'Tasco Direct',
    status: 'active',
    robots: 15,
    products: 10,
    dailyVisitors: 320,
    conversionRate: 5.2,
    revenue: 1680000,
    floorPlan: 'Floor 1-2: Multi-level (1200m²)'
  },
  {
    id: 'ST003',
    name: 'Tasco Da Nang',
    location: 'Da Nang, Vietnam',
    merchant: 'Partner Auto Group',
    status: 'active',
    robots: 8,
    products: 6,
    dailyVisitors: 180,
    conversionRate: 3.9,
    revenue: 890000,
    floorPlan: 'Floor 1: Compact (500m²)'
  },
  {
    id: 'ST004',
    name: 'Tasco Can Tho',
    location: 'Can Tho, Vietnam',
    merchant: 'Mekong Motors',
    status: 'maintenance',
    robots: 6,
    products: 5,
    dailyVisitors: 120,
    conversionRate: 3.2,
    revenue: 520000,
    floorPlan: 'Floor 1: Regional (400m²)'
  },
];

const heatmapData = [
  { zone: 'Tasco8 Display', traffic: 85, engagement: 92, conversions: 12 },
  { zone: 'Tasco9 Display', traffic: 78, engagement: 88, conversions: 9 },
  { zone: 'Tasco34 Display', traffic: 65, engagement: 75, conversions: 7 },
  { zone: 'Test Drive Area', traffic: 45, engagement: 95, conversions: 18 },
  { zone: 'Financing Desk', traffic: 38, engagement: 85, conversions: 15 },
  { zone: 'Accessories', traffic: 52, engagement: 68, conversions: 5 },
];

export default function StoreManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStore, setSelectedStore] = useState<StoreData | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredStores = mockStores.filter(store =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'maintenance': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'closed': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const openStoreDetails = (store: StoreData) => {
    setSelectedStore(store);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Store className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Store Management</h1>
            <p className="text-muted-foreground">Manage showrooms and retail locations</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add New Store
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Stores</p>
                <p className="text-2xl font-bold">24</p>
              </div>
              <Store className="w-8 h-8 text-primary/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">+3 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Stores</p>
                <p className="text-2xl font-bold">22</p>
              </div>
              <Activity className="w-8 h-8 text-green-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">91.7% operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Robots</p>
                <p className="text-2xl font-bold">248</p>
              </div>
              <Users className="w-8 h-8 text-blue-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Across all locations</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Conversion</p>
                <p className="text-2xl font-bold">4.3%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-500/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">+0.5% vs last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Store Locations</CardTitle>
            <div className="flex gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search stores..."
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
            {filteredStores.map((store) => (
              <Card key={store.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Store className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{store.name}</h3>
                          <Badge variant="outline" className={getStatusColor(store.status)}>
                            {store.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {store.location}
                          </span>
                          <span>•</span>
                          <span>{store.merchant}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="text-muted-foreground">Robots</p>
                        <p className="font-semibold">{store.robots}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Products</p>
                        <p className="font-semibold">{store.products}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Daily Visitors</p>
                        <p className="font-semibold">{store.dailyVisitors}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Conv. Rate</p>
                        <p className="font-semibold text-green-500">{store.conversionRate}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Revenue</p>
                        <p className="font-semibold">${(store.revenue / 1000).toFixed(0)}K</p>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openStoreDetails(store)}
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

      {/* Store Details Modal */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Store className="w-5 h-5" />
              {selectedStore?.name}
            </DialogTitle>
          </DialogHeader>

          {selectedStore && (
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="floor-plan">Floor Plan</TabsTrigger>
                <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Store Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Store ID:</span>
                        <span className="font-semibold">{selectedStore.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location:</span>
                        <span className="font-semibold">{selectedStore.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Merchant:</span>
                        <span className="font-semibold">{selectedStore.merchant}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Floor Plan:</span>
                        <span className="font-semibold">{selectedStore.floorPlan}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Resources</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Robots Deployed</span>
                          <span className="font-semibold">{selectedStore.robots}/15</span>
                        </div>
                        <Progress value={(selectedStore.robots / 15) * 100} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Products Available</span>
                          <span className="font-semibold">{selectedStore.products}/10</span>
                        </div>
                        <Progress value={(selectedStore.products / 10) * 100} />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">{selectedStore.dailyVisitors}</p>
                        <p className="text-sm text-muted-foreground">Daily Visitors</p>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold text-green-500">{selectedStore.conversionRate}%</p>
                        <p className="text-sm text-muted-foreground">Conversion Rate</p>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold">${(selectedStore.revenue / 1000).toFixed(0)}K</p>
                        <p className="text-sm text-muted-foreground">Daily Revenue</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="floor-plan">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Map className="w-5 h-5" />
                      Floor Plan Layout
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Map className="w-16 h-16 mx-auto text-muted-foreground/50 mb-2" />
                        <p className="text-muted-foreground">Interactive floor plan visualization</p>
                        <p className="text-sm text-muted-foreground">{selectedStore.floorPlan}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="heatmap">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Flame className="w-5 h-5" />
                      Traffic Heatmap
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {heatmapData.map((zone, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{zone.zone}</span>
                            <span className="text-muted-foreground">
                              {zone.traffic}% traffic • {zone.conversions} conversions
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <div className="flex-1">
                              <Progress value={zone.traffic} className="h-2" />
                              <p className="text-xs text-muted-foreground mt-1">Traffic</p>
                            </div>
                            <div className="flex-1">
                              <Progress value={zone.engagement} className="h-2" />
                              <p className="text-xs text-muted-foreground mt-1">Engagement</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="performance">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Performance Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 border rounded-lg">
                          <p className="text-sm text-muted-foreground mb-2">Week over Week</p>
                          <p className="text-2xl font-bold text-green-500">+12.5%</p>
                          <p className="text-xs text-muted-foreground">Traffic increase</p>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <p className="text-sm text-muted-foreground mb-2">Month over Month</p>
                          <p className="text-2xl font-bold text-green-500">+8.3%</p>
                          <p className="text-xs text-muted-foreground">Revenue growth</p>
                        </div>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="text-sm font-medium mb-2">Top Performing Products</p>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Tasco8 Plus</span>
                            <span className="text-green-500">45 inquiries</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Tasco9</span>
                            <span className="text-green-500">38 inquiries</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Tasco34</span>
                            <span className="text-green-500">28 inquiries</span>
                          </div>
                        </div>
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
