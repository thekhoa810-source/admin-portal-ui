import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  FileDown, 
  Mail,
  TrendingUp
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  FunnelChart,
  Funnel,
  LabelList
} from 'recharts';
import { getVehiclePerformance, getTopQuestions } from '@/lib/mockData';

const funnelData = [
  { name: 'Visitors', value: 14580, fill: 'hsl(var(--chart-1))' },
  { name: 'Engaged', value: 9914, fill: 'hsl(var(--chart-2))' },
  { name: 'Deep Engagement', value: 4858, fill: 'hsl(var(--chart-3))' },
  { name: 'High Intent', value: 1797, fill: 'hsl(var(--chart-4))' },
  { name: 'Sales', value: 87, fill: 'hsl(var(--chart-5))' },
];

const contributionData = [
  { name: 'Robot Only', value: 26.4, fill: 'hsl(var(--chart-1))' },
  { name: 'Robot → Human', value: 66.7, fill: 'hsl(var(--chart-2))' },
  { name: 'Human Only', value: 6.9, fill: 'hsl(var(--chart-3))' },
];

const trafficHeatmap = [
  { day: 'Mon', '08:00': 45, '10:00': 67, '12:00': 82, '14:00': 95, '16:00': 88, '18:00': 72, '20:00': 34 },
  { day: 'Tue', '08:00': 42, '10:00': 71, '12:00': 79, '14:00': 98, '16:00': 91, '18:00': 69, '20:00': 31 },
  { day: 'Wed', '08:00': 48, '10:00': 75, '12:00': 85, '14:00': 102, '16:00': 95, '18:00': 77, '20:00': 38 },
  { day: 'Thu', '08:00': 51, '10:00': 78, '12:00': 88, '14:00': 105, '16:00': 98, '18:00': 81, '20:00': 42 },
  { day: 'Fri', '08:00': 62, '10:00': 89, '12:00': 96, '14:00': 118, '16:00': 112, '18:00': 95, '20:00': 56 },
];

export default function AnalyticsDashboard() {
  const vehicleData = getVehiclePerformance();
  const topQuestions = getTopQuestions();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Comprehensive business insights and metrics</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="7days">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
          <Button variant="outline" className="gap-2">
            <FileDown className="w-4 h-4" />
            Export Excel
          </Button>
          <Button variant="outline" className="gap-2">
            <Mail className="w-4 h-4" />
            Schedule Email
          </Button>
        </div>
      </div>

      {/* Executive KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">ROI</div>
                <div className="text-3xl font-bold mt-2">245%</div>
                <div className="flex items-center gap-1 text-sm text-success mt-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>↑ 23% vs last period</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Customers Served</div>
            <div className="text-3xl font-bold mt-2">14,580</div>
            <div className="flex items-center gap-1 text-sm text-success mt-1">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 15% vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Conversion Rate</div>
            <div className="text-3xl font-bold mt-2">4.2%</div>
            <div className="flex items-center gap-1 text-sm text-success mt-1">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 0.8% vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
            <div className="text-3xl font-bold mt-2">4.7/5</div>
            <div className="flex items-center gap-1 text-sm text-success mt-1">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 0.2 vs last period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conversion Funnel */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
          <p className="text-sm text-muted-foreground">Customer journey from entry to sale</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4 mb-6">
            {funnelData.map((stage, idx) => (
              <div key={stage.name} className="text-center">
                <div className="text-2xl font-bold">{stage.value.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">{stage.name}</div>
                {idx > 0 && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {((stage.value / funnelData[idx - 1].value) * 100).toFixed(1)}% conversion
                  </div>
                )}
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <FunnelChart>
              <Tooltip />
              <Funnel dataKey="value" data={funnelData} isAnimationActive>
                <LabelList position="right" fill="#000" stroke="none" dataKey="name" />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vehicle Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Performance</CardTitle>
            <p className="text-sm text-muted-foreground">Interest and sales by model</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vehicleData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  dataKey="vehicle" 
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Robot Contribution */}
        <Card>
          <CardHeader>
            <CardTitle>Robot Contribution</CardTitle>
            <p className="text-sm text-muted-foreground">Sales attribution by channel</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={contributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {contributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Questions */}
      <Card>
        <CardHeader>
          <CardTitle>Top Customer Questions</CardTitle>
          <p className="text-sm text-muted-foreground">Most frequently asked questions</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topQuestions.map((q, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{q.question}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Asked {q.count.toLocaleString()} times
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">Satisfaction:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">{q.satisfaction}</span>
                    <span className="text-warning">⭐</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
