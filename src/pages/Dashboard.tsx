import { useEffect, useState } from 'react';
import { Activity, Users, MessageCircle, Target, AlertCircle, Play, FileText, Plus, Wrench } from 'lucide-react';
import { KPICard } from '@/components/dashboard/KPICard';
import { LiveFleetMap } from '@/components/dashboard/LiveFleetMap';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { generateRobots, getHourlyTraffic } from '@/lib/mockData';

export default function Dashboard() {
  const [robots, setRobots] = useState(() => generateRobots(150));
  const [hourlyData] = useState(() => getHourlyTraffic());

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRobots(prevRobots => {
        const newRobots = [...prevRobots];
        const randomIndex = Math.floor(Math.random() * newRobots.length);
        const robot = newRobots[randomIndex];
        
        // Randomly update battery
        if (robot.battery > 10 && robot.status !== 'charging') {
          robot.battery = Math.max(10, robot.battery - Math.random() * 2);
        } else if (robot.status === 'charging') {
          robot.battery = Math.min(100, robot.battery + Math.random() * 5);
        }
        
        return newRobots;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const onlineCount = robots.filter(r => ['online', 'working', 'idle'].includes(r.status)).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Robots Hoạt động"
          value={`${onlineCount}/150`}
          subtitle={`${Math.round((onlineCount / 150) * 100)}%`}
          icon={Activity}
          iconColor="success"
          trend={{ value: '↑ 2 robots', isPositive: true }}
          progress={(onlineCount / 150) * 100}
        />
        <KPICard
          title="Lượng khách hàng hôm nay"
          value="487"
          icon={Users}
          iconColor="info"
          trend={{ value: '↑ 12%', isPositive: true }}
        />
        <KPICard
          title="Tương tác"
          value="1,234"
          icon={MessageCircle}
          iconColor="primary"
          trend={{ value: '↑ 8%', isPositive: true }}
        />
        <KPICard
          title="Tỷ lệ chuyển đổi"
          value="18.5%"
          icon={Target}
          iconColor="warning"
          trend={{ value: '↑ 2.1%', isPositive: true }}
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Fleet Map */}
        <div className="lg:col-span-2">
          <LiveFleetMap robots={robots} />
        </div>

        {/* Activity Chart */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Tần suất hoạt động theo giờ</CardTitle>
            <p className="text-sm text-muted-foreground">Lưu lượng khách hàng</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={hourlyData}>
                <defs>
                  <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  dataKey="hour" 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="customers" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorCustomers)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Showroom Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Bản đồ nhiệt showroom – Khu vực có lưu lượng cao</CardTitle>
          <p className="text-sm text-muted-foreground">Mức độ khách tập trung theo khu trưng bày</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative h-32 bg-gradient-to-br from-destructive/60 to-destructive/30 rounded-lg p-4 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-destructive-foreground">Khu Tasco9</h3>
                <p className="text-sm text-destructive-foreground/80">SUV cao cấp</p>
              </div>
              <div className="text-2xl font-bold text-destructive-foreground">187 khách</div>
            </div>
            <div className="relative h-32 bg-gradient-to-br from-warning/60 to-warning/30 rounded-lg p-4 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-warning-foreground">Khu Tasco8</h3>
                <p className="text-sm text-warning-foreground/80">Lựa chọn phổ biến</p>
              </div>
              <div className="text-2xl font-bold text-warning-foreground">142 khách</div>
            </div>
            <div className="relative h-32 bg-gradient-to-br from-info/60 to-info/30 rounded-lg p-4 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-info-foreground">Khu vực lễ tân</h3>
                <p className="text-sm text-info-foreground/80">Chào đón khách</p>
              </div>
              <div className="text-2xl font-bold text-info-foreground">98 khách</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle>Cảnh báo hoạt động</CardTitle>
              <Badge variant="destructive">3</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Robot #24</span>
                  <Badge variant="destructive" className="text-xs">Khẩn cấp</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Pin còn 15% – cần sạc ngay</p>
                <p className="text-xs text-muted-foreground mt-1">5 phút trước</p>
              </div>
              <Button size="sm" variant="outline">Xử lý</Button>
            </div>

            <div className="flex items-start gap-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
              <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Robot #89</span>
                  <Badge variant="outline" className="text-xs border-warning text-warning">Trung bình</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Lỗi cảm biến - LiDAR hoạt động kém</p>
                <p className="text-xs text-muted-foreground mt-1">12 phút trước</p>
              </div>
              <Button size="sm" variant="outline">Xử lý</Button>
            </div>

            <div className="flex items-start gap-3 p-3 bg-info/10 rounded-lg border border-info/20">
              <AlertCircle className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">5 Robots</span>
                  <Badge variant="outline" className="text-xs border-info text-info">Thấp</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Pin dưới 30% - nên sạc sớm</p>
                <p className="text-xs text-muted-foreground mt-1">18 phút trước</p>
              </div>
              <Button size="sm" variant="outline">Xử lý</Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Thao tác nhanh</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button className="h-24 flex flex-col gap-2" variant="outline">
                <Play className="w-6 h-6" />
                <span>Bắt đầu tuần tra</span>
              </Button>
              <Button className="h-24 flex flex-col gap-2" variant="outline">
                <FileText className="w-6 h-6" />
                <span>Xem báo cáo</span>
              </Button>
              <Button className="h-24 flex flex-col gap-2" variant="outline">
                <Plus className="w-6 h-6" />
                <span>Tạo nhiệm vụ</span>
              </Button>
              <Button className="h-24 flex flex-col gap-2" variant="outline">
                <Wrench className="w-6 h-6" />
                <span>Lên lịch bảo trì</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}