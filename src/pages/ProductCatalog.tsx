import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, Search, Plus, Car, Battery, Zap, Settings,
  Eye, Edit, Brain, Database, TrendingUp, Tag
} from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from '@/components/ui/textarea';

interface ProductData {
  id: string;
  name: string;
  model: string;
  category: 'sedan' | 'suv' | 'electric';
  price: number;
  range: number;
  battery: string;
  acceleration: string;
  inventory: {
    total: number;
    available: number;
    reserved: number;
  };
  aiTrainingData: {
    features: string[];
    benefits: string[];
    comparisons: string[];
    faqCount: number;
  };
  status: 'active' | 'limited' | 'coming-soon';
}

const mockProducts: ProductData[] = [
  {
    id: 'Tasco8',
    name: 'Tasco Tasco8',
    model: 'Tasco8 Plus',
    category: 'suv',
    price: 59000,
    range: 447,
    battery: '87.7 kWh',
    acceleration: '5.5s (0-100km/h)',
    inventory: { total: 250, available: 185, reserved: 65 },
    aiTrainingData: {
      features: ['Dual motor AWD', 'Level 2+ ADAS', 'Panoramic sunroof', '15.6" touchscreen'],
      benefits: ['Long range capability', 'Advanced safety features', 'Premium interior', 'Fast charging'],
      comparisons: ['vs Tesla Model Y', 'vs Hyundai Ioniq 5', 'vs Kia EV6'],
      faqCount: 48
    },
    status: 'active'
  },
  {
    id: 'Tasco9',
    name: 'Tasco Tasco9',
    model: 'Tasco9 Eco',
    category: 'suv',
    price: 83000,
    range: 680,
    battery: '123 kWh',
    acceleration: '6.5s (0-100km/h)',
    inventory: { total: 150, available: 92, reserved: 58 },
    aiTrainingData: {
      features: ['7-seater capacity', 'Dual motor AWD', 'Premium sound system', '16" center display'],
      benefits: ['Family-friendly', 'Longest range in class', 'Luxurious comfort', 'Advanced technology'],
      comparisons: ['vs BMW iX', 'vs Mercedes EQS SUV', 'vs Audi e-tron'],
      faqCount: 52
    },
    status: 'active'
  },
  {
    id: 'Tasco34',
    name: 'Tasco Tasco34',
    model: 'Tasco34',
    category: 'sedan',
    price: 45000,
    range: 318,
    battery: '59.6 kWh',
    acceleration: '5.8s (0-100km/h)',
    inventory: { total: 180, available: 145, reserved: 35 },
    aiTrainingData: {
      features: ['Compact electric sedan', 'Smart connectivity', 'Efficient performance'],
      benefits: ['Urban mobility', 'Cost-effective', 'Easy to park', 'Low maintenance'],
      comparisons: ['vs Tesla Model 3', 'vs Nissan Leaf', 'vs Chevrolet Bolt'],
      faqCount: 35
    },
    status: 'active'
  },
  {
    id: 'Tasco3',
    name: 'Tasco Tasco3',
    model: 'Tasco3 Compact',
    category: 'electric',
    price: 20000,
    range: 210,
    battery: '18.64 kWh',
    acceleration: '8.2s (0-100km/h)',
    inventory: { total: 300, available: 268, reserved: 32 },
    aiTrainingData: {
      features: ['Mini electric', 'City car', 'Affordable EV'],
      benefits: ['Budget-friendly', 'Perfect for city', 'Low running costs'],
      comparisons: ['vs Wuling Mini EV', 'vs Smart EQ'],
      faqCount: 28
    },
    status: 'active'
  },
];

export default function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'sedan': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'suv': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'electric': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'limited': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'coming-soon': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const openProductDetails = (product: ProductData) => {
    setSelectedProduct(product);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Package className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Product Catalog</h1>
            <p className="text-muted-foreground">Manage vehicle inventory and AI knowledge base</p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Car className="w-8 h-8 text-primary/60" />
            </div>
            <p className="text-xs text-green-500 mt-2">+2 new models</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Inventory</p>
                <p className="text-2xl font-bold">880</p>
              </div>
              <Package className="w-8 h-8 text-blue-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">690 available</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">AI FAQ Entries</p>
                <p className="text-2xl font-bold">163</p>
              </div>
              <Brain className="w-8 h-8 text-purple-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Training data points</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Price</p>
                <p className="text-2xl font-bold">$51.8K</p>
              </div>
              <Tag className="w-8 h-8 text-green-500/60" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Product range</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Product Grid */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Vehicle Catalog</CardTitle>
            <div className="flex gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Car className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{product.name}</h3>
                          <p className="text-sm text-muted-foreground">{product.model}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <Badge variant="outline" className={getCategoryColor(product.category)}>
                          {product.category}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(product.status)}>
                          {product.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-green-500" />
                        <span className="text-muted-foreground">Price:</span>
                        <span className="font-semibold">${(product.price / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-blue-500" />
                        <span className="text-muted-foreground">Range:</span>
                        <span className="font-semibold">{product.range}km</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Battery className="w-4 h-4 text-purple-500" />
                        <span className="text-muted-foreground">Battery:</span>
                        <span className="font-semibold">{product.battery}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-orange-500" />
                        <span className="text-muted-foreground">0-100:</span>
                        <span className="font-semibold">{product.acceleration}</span>
                      </div>
                    </div>

                    {/* Inventory */}
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Inventory Status</span>
                        <span className="text-sm text-muted-foreground">
                          {product.inventory.available}/{product.inventory.total} available
                        </span>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <div className="flex-1 text-center p-2 bg-background rounded">
                          <p className="font-semibold text-green-500">{product.inventory.available}</p>
                          <p className="text-muted-foreground">Available</p>
                        </div>
                        <div className="flex-1 text-center p-2 bg-background rounded">
                          <p className="font-semibold text-yellow-500">{product.inventory.reserved}</p>
                          <p className="text-muted-foreground">Reserved</p>
                        </div>
                        <div className="flex-1 text-center p-2 bg-background rounded">
                          <p className="font-semibold">{product.inventory.total}</p>
                          <p className="text-muted-foreground">Total</p>
                        </div>
                      </div>
                    </div>

                    {/* AI Data */}
                    <div className="flex items-center justify-between p-3 bg-purple-500/5 border border-purple-500/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4 text-purple-500" />
                        <span className="text-sm font-medium">AI Training Data</span>
                      </div>
                      <Badge variant="secondary">{product.aiTrainingData.faqCount} FAQs</Badge>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openProductDetails(product)}
                        className="flex-1 gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Product Details Modal */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Car className="w-5 h-5" />
              {selectedProduct?.name} - {selectedProduct?.model}
            </DialogTitle>
          </DialogHeader>

          {selectedProduct && (
            <Tabs defaultValue="specs" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="ai-training">AI Training</TabsTrigger>
                <TabsTrigger value="inventory">Inventory</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
              </TabsList>

              <TabsContent value="specs" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Product Specifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span className="text-muted-foreground">Model:</span>
                        <span className="font-semibold">{selectedProduct.model}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span className="text-muted-foreground">Category:</span>
                        <Badge className={getCategoryColor(selectedProduct.category)}>{selectedProduct.category}</Badge>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span className="text-muted-foreground">Price:</span>
                        <span className="font-semibold">${selectedProduct.price.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span className="text-muted-foreground">Range:</span>
                        <span className="font-semibold">{selectedProduct.range} km</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span className="text-muted-foreground">Battery:</span>
                        <span className="font-semibold">{selectedProduct.battery}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span className="text-muted-foreground">Acceleration:</span>
                        <span className="font-semibold">{selectedProduct.acceleration}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ai-training" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      AI Knowledge Base - Robot Training Data
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold">Key Features</h4>
                        <Button variant="outline" size="sm">
                          <Plus className="w-3 h-3 mr-1" />
                          Add Feature
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {selectedProduct.aiTrainingData.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-muted/50 rounded text-sm">
                            <Settings className="w-4 h-4 text-primary" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold">Customer Benefits</h4>
                        <Button variant="outline" size="sm">
                          <Plus className="w-3 h-3 mr-1" />
                          Add Benefit
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {selectedProduct.aiTrainingData.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-muted/50 rounded text-sm">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold">Competitive Comparisons</h4>
                        <Button variant="outline" size="sm">
                          <Plus className="w-3 h-3 mr-1" />
                          Add Comparison
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {selectedProduct.aiTrainingData.comparisons.map((comp, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-muted/50 rounded text-sm">
                            <Database className="w-4 h-4 text-blue-500" />
                            <span>{comp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="text-sm font-semibold mb-2">Custom FAQ Responses</h4>
                      <Textarea 
                        placeholder="Add custom responses for common customer questions..."
                        className="min-h-[100px]"
                      />
                      <Button className="mt-2" size="sm">Save FAQ Response</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="inventory" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Inventory Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                          <p className="text-3xl font-bold text-green-500">{selectedProduct.inventory.available}</p>
                          <p className="text-sm text-muted-foreground">Available</p>
                        </div>
                        <div className="text-center p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                          <p className="text-3xl font-bold text-yellow-500">{selectedProduct.inventory.reserved}</p>
                          <p className="text-sm text-muted-foreground">Reserved</p>
                        </div>
                        <div className="text-center p-4 bg-primary/10 border border-primary/20 rounded-lg">
                          <p className="text-3xl font-bold">{selectedProduct.inventory.total}</p>
                          <p className="text-sm text-muted-foreground">Total</p>
                        </div>
                      </div>
                      <div className="pt-4 border-t">
                        <p className="text-sm font-medium mb-2">Inventory by Store</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between p-2 bg-muted/50 rounded">
                            <span>Hanoi Flagship</span>
                            <span className="font-semibold">45 units</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/50 rounded">
                            <span>HCMC Central</span>
                            <span className="font-semibold">68 units</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted/50 rounded">
                            <span>Da Nang</span>
                            <span className="font-semibold">32 units</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="performance">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Sales Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 border rounded-lg">
                          <p className="text-sm text-muted-foreground mb-2">Monthly Sales</p>
                          <p className="text-2xl font-bold">128 units</p>
                          <p className="text-xs text-green-500">+15% vs last month</p>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <p className="text-sm text-muted-foreground mb-2">Conversion Rate</p>
                          <p className="text-2xl font-bold">18.5%</p>
                          <p className="text-xs text-green-500">+2.3% improvement</p>
                        </div>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <p className="text-sm font-medium mb-2">Customer Interest Trend</p>
                        <p className="text-muted-foreground text-sm">
                          High interest in test drives and financing options
                        </p>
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
