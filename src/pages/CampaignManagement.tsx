import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Megaphone, Search, Plus, Calendar, Target, TrendingUp,
  Eye, Edit, MapPin, DollarSign, Users, BarChart3
} from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from '@/components/ui/progress';

interface CampaignData {
  id: string;
  name: string;
  type: 'seasonal' | 'product-launch' | 'promotional' | 'test-drive';
  status: 'active' | 'scheduled' | 'ended';
  startDate: string;
  endDate: string;
  stores: string[];
  targetAudience: string;
  budget: number;
  spent: number;
  leads: number;
  conversions: number;
  roi: number;
}

const mockCampaigns: CampaignData[] = [
  {
    id: 'CP001',
    name: 'Tasco8 Year-End Sale 2024',
    type: 'seasonal',
    status: 'active',
    startDate: '2024-11-01',
    endDate: '2024-12-31',
    stores: ['Hanoi Flagship', 'HCMC Central', 'Da Nang'],
    targetAudience: 'First-time EV buyers, Age 30-45',
    budget: 150000,
    spent: 89000,
    leads: 342,
    conversions: 28,
    roi: 185
  },
  {
    id: 'CP002',
    name: 'Tasco9 Luxury Launch',
    type: 'product-launch',
    status: 'active',
    startDate: '2024-10-15',
    endDate: '2025-01-15',
    stores: ['Hanoi Flagship', 'HCMC Central'],
    targetAudience: 'Premium segment, Age 35-55',
    budget: 250000,
    spent: 142000,
    leads: 185,
    conversions: 18,
    roi: 220
  },
  {
    id: 'CP003',
    name: 'Tasco34 Test Drive Weekend',
    type: 'test-drive',
    status: 'scheduled',
    startDate: '2025-01-10',
    endDate: '2025-01-12',
    stores: ['All stores'],
    targetAudience: 'Urban professionals, Age 25-40',
    budget: 45000,
    spent: 0,
    leads: 0,
    conversions: 0,
    roi: 0
  },
  {
    id: 'CP004',
    name: 'Black Friday Flash Sale',
    type: 'promotional',
    status: 'ended',
    startDate: '2024-11-24',
    endDate: '2024-11-26',
    stores: ['All stores'],
    targetAudience: 'Deal seekers, All ages',
    budget: 80000,
    spent: 78000,
    leads: 520,
    conversions: 42,
    roi: 315
  },
];

export default function CampaignManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignData | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredCampaigns = mockCampaigns.filter(campaign =>
    campaign.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'seasonal': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'product-launch': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'promotional': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'test-drive': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'scheduled': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'ended': return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const openCampaignDetails = (campaign: CampaignData) => {
    setSelectedCampaign(campaign);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Megaphone className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Campaign Management</h1>
            <p className="text-muted-foreground">Manage marketing campaigns and promotions</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Create Campaign
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Campaigns</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Megaphone className="w-8 h-8 text-primary/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">2 launching soon</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-2xl font-bold">1,047</p>
              </div>
              <Users className="w-8 h-8 text-blue-500/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">+24% this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conversions</p>
                <p className="text-2xl font-bold">88</p>
              </div>
              <Target className="w-8 h-8 text-green-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">8.4% conv. rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg ROI</p>
                <p className="text-2xl font-bold">240%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-500/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">+32% improvement</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Campaigns List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Marketing Campaigns</CardTitle>
            <div className="flex gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search campaigns..."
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
            {filteredCampaigns.map((campaign) => (
              <Card key={campaign.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Megaphone className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{campaign.name}</h3>
                          <Badge variant="outline" className={getTypeColor(campaign.type)}>
                            {campaign.type}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(campaign.status)}>
                            {campaign.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {campaign.stores.length} stores
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="text-muted-foreground">Budget</p>
                        <p className="font-semibold">${(campaign.budget / 1000).toFixed(0)}K</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Spent</p>
                        <p className="font-semibold">${(campaign.spent / 1000).toFixed(0)}K</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Leads</p>
                        <p className="font-semibold">{campaign.leads}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Conversions</p>
                        <p className="font-semibold text-green-500">{campaign.conversions}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">ROI</p>
                        <p className="font-semibold text-purple-500">{campaign.roi}%</p>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openCampaignDetails(campaign)}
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

      {/* Campaign Details Modal */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Megaphone className="w-5 h-5" />
              {selectedCampaign?.name}
            </DialogTitle>
          </DialogHeader>

          {selectedCampaign && (
            <div className="space-y-6">
              {/* Campaign Info */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Campaign Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Campaign ID:</span>
                      <span className="font-semibold">{selectedCampaign.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <Badge variant="outline" className={getTypeColor(selectedCampaign.type)}>
                        {selectedCampaign.type}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant="outline" className={getStatusColor(selectedCampaign.status)}>
                        {selectedCampaign.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-semibold">
                        {Math.ceil((new Date(selectedCampaign.endDate).getTime() - new Date(selectedCampaign.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Target Audience</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm">{selectedCampaign.targetAudience}</p>
                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground mb-2">Store Coverage</p>
                      <div className="flex flex-wrap gap-1">
                        {selectedCampaign.stores.map((store, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {store}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Budget & Spending */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Budget & Spending
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Budget Utilization</span>
                      <span className="font-semibold">
                        ${selectedCampaign.spent.toLocaleString()} / ${selectedCampaign.budget.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={(selectedCampaign.spent / selectedCampaign.budget) * 100} />
                    <p className="text-xs text-muted-foreground mt-1">
                      {((selectedCampaign.spent / selectedCampaign.budget) * 100).toFixed(1)}% spent
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Total Budget</p>
                      <p className="text-xl font-bold">${(selectedCampaign.budget / 1000).toFixed(0)}K</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Spent</p>
                      <p className="text-xl font-bold">${(selectedCampaign.spent / 1000).toFixed(0)}K</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Remaining</p>
                      <p className="text-xl font-bold text-green-500">
                        ${((selectedCampaign.budget - selectedCampaign.spent) / 1000).toFixed(0)}K
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <p className="text-2xl font-bold text-blue-500">{selectedCampaign.leads}</p>
                      <p className="text-sm text-muted-foreground">Leads Generated</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <p className="text-2xl font-bold text-green-500">{selectedCampaign.conversions}</p>
                      <p className="text-sm text-muted-foreground">Conversions</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <p className="text-2xl font-bold text-orange-500">
                        {selectedCampaign.leads > 0 ? ((selectedCampaign.conversions / selectedCampaign.leads) * 100).toFixed(1) : 0}%
                      </p>
                      <p className="text-sm text-muted-foreground">Conversion Rate</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <p className="text-2xl font-bold text-purple-500">{selectedCampaign.roi}%</p>
                      <p className="text-sm text-muted-foreground">ROI</p>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium mb-2">Campaign Insights</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Peak engagement during weekend hours</li>
                      <li>• Highest conversion rate in {selectedCampaign.stores[0]}</li>
                      <li>• Test drive requests increased by 45%</li>
                      <li>• {selectedCampaign.targetAudience.split(',')[0]} showing strongest interest</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
