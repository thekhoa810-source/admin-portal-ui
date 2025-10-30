import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  CheckCircle2, 
  Eye, 
  MessageSquare, 
  Database,
  FileText,
  Search,
  Plus,
  Play
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AIIntelligence() {
  const [temperature, setTemperature] = useState([0.7]);
  const [visionEnabled, setVisionEnabled] = useState(true);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Intelligence & Smart Consultation</h1>
          <p className="text-muted-foreground mt-1">LLM configuration and conversation management</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 text-success rounded-full text-sm">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-slow"></div>
            Connected to GPT-4
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="llm-config" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="llm-config" className="gap-2">
            <Brain className="w-4 h-4" />
            LLM Config
          </TabsTrigger>
          <TabsTrigger value="vision" className="gap-2">
            <Eye className="w-4 h-4" />
            Vision Context
          </TabsTrigger>
          <TabsTrigger value="prompts" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Prompts
          </TabsTrigger>
          <TabsTrigger value="knowledge" className="gap-2">
            <Database className="w-4 h-4" />
            Knowledge Base
          </TabsTrigger>
          <TabsTrigger value="logs" className="gap-2">
            <FileText className="w-4 h-4" />
            Conversation Logs
          </TabsTrigger>
        </TabsList>

        {/* LLM Config Tab */}
        <TabsContent value="llm-config" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Language Model Setup</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Provider</Label>
                  <Select defaultValue="openai">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="openai">OpenAI GPT-4</SelectItem>
                      <SelectItem value="anthropic">Anthropic Claude</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Model</Label>
                  <Select defaultValue="gpt-4-turbo">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>API Key</Label>
                <div className="flex gap-2">
                  <Input type="password" value="sk-•••••••••••••••" readOnly />
                  <Button variant="outline">Test</Button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle2 className="w-4 h-4" />
                Connection established
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Model Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Temperature</Label>
                  <span className="text-sm text-muted-foreground">{temperature[0]}</span>
                </div>
                <Slider
                  value={temperature}
                  onValueChange={setTemperature}
                  max={1}
                  step={0.1}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">Creativity vs Consistency</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Max Tokens</Label>
                  <Input type="number" defaultValue="2000" />
                </div>
                <div className="space-y-2">
                  <Label>Top P</Label>
                  <Input type="number" defaultValue="0.9" step="0.1" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Response Behavior</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Style</Label>
                  <Select defaultValue="professional">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional & Friendly</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="formal">Formal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select defaultValue="vi">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vi">Vietnamese</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Safety Guardrails</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="block-inappropriate" defaultChecked />
                <Label htmlFor="block-inappropriate">Block inappropriate questions</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="redirect-offtopic" defaultChecked />
                <Label htmlFor="redirect-offtopic">Redirect off-topic to vehicles</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="no-competitor" defaultChecked />
                <Label htmlFor="no-competitor">Never discuss competitor prices</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="mention-sales" defaultChecked />
                <Label htmlFor="mention-sales">Mention sales contact for final pricing</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vision Context Tab */}
        <TabsContent value="vision" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Vision Model</CardTitle>
                <div className="flex items-center gap-2">
                  <Label>Enable Vision</Label>
                  <Switch checked={visionEnabled} onCheckedChange={setVisionEnabled} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Model: GPT-4 Vision</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What Robot Can See</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="see-vehicle" defaultChecked />
                <Label htmlFor="see-vehicle">Which vehicle customer is near</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="see-body" defaultChecked />
                <Label htmlFor="see-body">Customer body language</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="see-group" defaultChecked />
                <Label htmlFor="see-group">Number of people in group</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="see-parts" defaultChecked />
                <Label htmlFor="see-parts">Car parts customer is looking at</Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Context Injection Rules</CardTitle>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Rule
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <p className="text-sm font-medium">When near Tasco9 → Inject Tasco9 specs</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <p className="text-sm font-medium">Customer points at wheel → Explain wheel specs</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <p className="text-sm font-medium">Customer opens door → Talk about interior</p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Prompts Tab */}
        <TabsContent value="prompts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Prompt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                rows={8}
                defaultValue="Bạn là trợ lý tư vấn xe điện thông minh tại showroom Tasco. Nhiệm vụ của bạn là cung cấp thông tin chính xác, hữu ích về các dòng xe điện Tasco, đặc biệt là Tasco9, Tasco8, và Tasco7. Hãy luôn thân thiện, chuyên nghiệp và tập trung vào nhu cầu của khách hàng."
                className="font-mono text-sm"
              />
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Character count: 285</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Reset</Button>
                  <Button size="sm">Save</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Context-Specific Prompts</CardTitle>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Prompt
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                <AccordionItem value="Tasco9">
                  <AccordionTrigger>When at Tasco9 Display</AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <Textarea rows={4} defaultValue="Focus on Tasco9's premium features..." />
                    <Button size="sm">Save</Button>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="hesitant">
                  <AccordionTrigger>When customer looks hesitant</AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <Textarea rows={4} defaultValue="Address common concerns..." />
                    <Button size="sm">Save</Button>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="price">
                  <AccordionTrigger>When discussing price</AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <Textarea rows={4} defaultValue="Emphasize value and financing options..." />
                    <Button size="sm">Save</Button>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Knowledge Base Tab */}
        <TabsContent value="knowledge" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Knowledge Sources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div>
                    <p className="font-medium">Vehicle Database</p>
                    <p className="text-sm text-muted-foreground">12 vehicles</p>
                  </div>
                </div>
                <Badge variant="outline">Last updated: 28/10/2025</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div>
                    <p className="font-medium">Q&A Repository</p>
                    <p className="text-sm text-muted-foreground">247 entries</p>
                  </div>
                </div>
                <Badge variant="outline">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div>
                    <p className="font-medium">Company Policies & Guidelines</p>
                    <p className="text-sm text-muted-foreground">Complete</p>
                  </div>
                </div>
                <Badge variant="outline">Active</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Knowledge Base Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">1,247</div>
                  <div className="text-sm text-muted-foreground">Total Entries</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-success">94%</div>
                  <div className="text-sm text-muted-foreground">Coverage</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">0</div>
                  <div className="text-sm text-muted-foreground">Gaps Found</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Conversation Logs Tab */}
        <TabsContent value="logs" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search conversations..." className="pl-9" />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Robots</SelectItem>
                    <SelectItem value="r001">Robot R001</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">Robot #12</Badge>
                        <span className="text-sm text-muted-foreground">Tasco9 Display</span>
                      </div>
                      <p className="text-sm text-muted-foreground">29/10/2025 14:35-14:42 (7 min)</p>
                      <p className="text-sm mt-2">Customer: Unknown (first visit)</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className="bg-success">Requested sales assistance</Badge>
                      <Button variant="outline" size="sm">View Transcript</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Last 7 Days Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-2xl font-bold">1,847</div>
                  <div className="text-sm text-muted-foreground">Total Conversations</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-success">92%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">94%</div>
                  <div className="text-sm text-muted-foreground">Avg Confidence</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">8%</div>
                  <div className="text-sm text-muted-foreground">Fallback Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
