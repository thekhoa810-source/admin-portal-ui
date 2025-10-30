import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Flame,
  Clock,
  TrendingUp,
  MapPin,
  MessageSquare,
  Camera,
  Send,
  Mail,
  Gift,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { generateCustomers, Customer } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const statusColors = {
  'high-interest': 'bg-destructive/10 border-destructive/20',
  'browsing': 'bg-warning/10 border-warning/20',
  'hesitant': 'bg-amber-500/10 border-amber-500/20',
};

const statusIcons = {
  'high-interest': '🔴',
  'browsing': '🟡',
  'hesitant': '⚠️',
};

export default function CustomerJourney() {
  const [customers] = useState<Customer[]>(() => generateCustomers(25));
  const [expandedCustomer, setExpandedCustomer] = useState<string | null>(null);

  const liveCount = customers.filter(c => c.status === 'high-interest' || c.status === 'browsing').length;
  const avgDwellTime = customers.reduce((sum, c) => sum + c.timeInShowroom, 0) / customers.length;
  const highIntentCount = customers.filter(c => c.status === 'high-interest').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Customer Journey Tracking</h1>
          <p className="text-muted-foreground mt-1">Real-time customer behavior analysis</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="realtime">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="realtime">Real-time</SelectItem>
              <SelectItem value="historical">Historical</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Live in Showroom</div>
                <div className="text-2xl font-bold mt-1 flex items-center gap-2">
                  {liveCount}
                  <div className="w-2 h-2 bg-destructive rounded-full animate-pulse-slow"></div>
                </div>
              </div>
              <div className="text-2xl">👥</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Avg Dwell Time</div>
                <div className="text-2xl font-bold mt-1">{avgDwellTime.toFixed(1)} min</div>
              </div>
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">High Intent</div>
                <div className="text-2xl font-bold mt-1 flex items-center gap-1">
                  {highIntentCount}
                  <Flame className="w-5 h-5 text-destructive" />
                </div>
              </div>
              <div className="text-2xl">🔥</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Today's Conversions</div>
                <div className="text-2xl font-bold mt-1">4</div>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Quick Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Status</Label>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="high-interest">High Intent</SelectItem>
                  <SelectItem value="browsing">Browsing</SelectItem>
                  <SelectItem value="hesitant">Hesitant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Time in Showroom</Label>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="short">&lt;5 min</SelectItem>
                  <SelectItem value="medium">5-15 min</SelectItem>
                  <SelectItem value="long">&gt;15 min</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Vehicle Interest</Label>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="Tasco9">Tasco9</SelectItem>
                  <SelectItem value="Tasco8">Tasco8</SelectItem>
                  <SelectItem value="Tasco7">Tasco7</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Customer List */}
        <div className="lg:col-span-3 space-y-4">
          {customers.slice(0, 10).map((customer) => (
            <Card 
              key={customer.id}
              className={cn(
                'border-2 transition-all',
                statusColors[customer.status],
                expandedCustomer === customer.id && 'ring-2 ring-primary'
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                    👤
                  </div>

                  {/* Journey Timeline */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-semibold">{customer.id}</span>
                      <Badge variant="outline" className="text-xs">
                        {customer.type === 'first-visit' ? 'First Visit' : 'Returning'}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {customer.timeInShowroom} min
                      </span>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {customer.journeySteps.map((step, idx) => (
                        <div key={idx} className="flex items-center gap-2 flex-shrink-0">
                          <div className="flex items-center gap-1 px-2 py-1 bg-background rounded text-xs">
                            <span className="text-muted-foreground">{step.time}</span>
                            <span>{step.action === 'Entered' ? '📍' : step.action === 'Greeted by Robot' ? '🤖' : step.action === 'Viewing' ? '👀' : '💬'}</span>
                            <span className="font-medium">{step.location}</span>
                          </div>
                          {idx < customer.journeySteps.length - 1 && (
                            <span className="text-muted-foreground">→</span>
                          )}
                        </div>
                      ))}
                      <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded text-xs">
                        <Clock className="w-3 h-3" />
                        <span className="font-medium">Still here</span>
                      </div>
                    </div>
                  </div>

                  {/* Intent Meter */}
                  <div className="flex flex-col items-center gap-2 flex-shrink-0">
                    <div className="relative w-16 h-16">
                      <svg className="transform -rotate-90 w-16 h-16">
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                          className="text-muted"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 28}`}
                          strokeDashoffset={`${2 * Math.PI * 28 * (1 - customer.intentScore / 100)}`}
                          className={cn(
                            customer.intentScore > 75 ? 'text-destructive' :
                            customer.intentScore > 40 ? 'text-warning' : 'text-muted-foreground'
                          )}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-bold">{customer.intentScore}%</span>
                      </div>
                    </div>
                    <div className="text-xs text-center">
                      {customer.status === 'high-interest' && (
                        <>
                          <span className="font-medium text-destructive">Very High</span>
                          <Flame className="w-4 h-4 text-destructive mx-auto" />
                        </>
                      )}
                      {customer.status === 'browsing' && (
                        <span className="font-medium text-warning">Browsing</span>
                      )}
                      {customer.status === 'hesitant' && (
                        <span className="font-medium text-amber-600">Hesitant</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <Button size="sm" variant="outline" className="gap-2">
                      <Camera className="w-4 h-4" />
                      Live
                    </Button>
                    <Button size="sm" className="gap-2 bg-primary">
                      <Send className="w-4 h-4" />
                      Notify
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => setExpandedCustomer(
                        expandedCustomer === customer.id ? null : customer.id
                      )}
                    >
                      {expandedCustomer === customer.id ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedCustomer === customer.id && (
                  <div className="mt-4 pt-4 border-t border-border space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Behavior Signals</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-success">✅</span>
                          <span>Long dwell time (15+ min)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-success">✅</span>
                          <span>Asked about price</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-success">✅</span>
                          <span>Taking photos</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-success">✅</span>
                          <span>Positive body language</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Recommended Actions</h4>
                      <div className="flex gap-2">
                        <Button size="sm" className="gap-2">
                          <Send className="w-4 h-4" />
                          Notify Sales Team
                        </Button>
                        <Button size="sm" variant="outline" className="gap-2">
                          <Mail className="w-4 h-4" />
                          Send Email
                        </Button>
                        <Button size="sm" variant="outline" className="gap-2">
                          <Gift className="w-4 h-4" />
                          Offer Test Drive
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
