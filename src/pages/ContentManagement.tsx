import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Upload, Search, Video, Music, Image, FileText, Play, Download, Eye, MoreVertical, Plus } from 'lucide-react';

interface MediaFile {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'image' | 'document';
  size: string;
  uploadDate: string;
  usedIn: number;
  tags: string[];
}

interface Script {
  id: string;
  name: string;
  category: string;
  steps: number;
  lastModified: string;
  status: 'active' | 'draft' | 'archived';
  usageCount: number;
}

const mockMedia: MediaFile[] = [
  { id: 'M001', name: 'Tasco9_360_View.mp4', type: 'video', size: '45MB', uploadDate: '2025-10-20', usedIn: 3, tags: ['Tasco9', 'intro'] },
  { id: 'M002', name: 'Tasco8_Features.mp4', type: 'video', size: '32MB', uploadDate: '2025-10-18', usedIn: 5, tags: ['Tasco8', 'features'] },
  { id: 'M003', name: 'Welcome_Audio.mp3', type: 'audio', size: '2.5MB', uploadDate: '2025-10-15', usedIn: 12, tags: ['greeting', 'audio'] },
  { id: 'M004', name: 'Tasco9_Hero.jpg', type: 'image', size: '3.2MB', uploadDate: '2025-10-22', usedIn: 8, tags: ['Tasco9', 'hero'] },
  { id: 'M005', name: 'Warranty_Guide.pdf', type: 'document', size: '1.8MB', uploadDate: '2025-10-10', usedIn: 2, tags: ['docs', 'warranty'] },
];

const mockScripts: Script[] = [
  { id: 'S001', name: 'Tasco9 Full Introduction', category: 'Vehicle Intro', steps: 8, lastModified: '2025-10-28', status: 'active', usageCount: 145 },
  { id: 'S002', name: 'Morning Greeting', category: 'Greeting', steps: 3, lastModified: '2025-10-25', status: 'active', usageCount: 892 },
  { id: 'S003', name: 'Tasco9 vs Tasco8 Comparison', category: 'Comparison', steps: 12, lastModified: '2025-10-24', status: 'active', usageCount: 67 },
  { id: 'S004', name: 'Battery FAQ', category: 'FAQ', steps: 5, lastModified: '2025-10-20', status: 'draft', usageCount: 0 },
  { id: 'S005', name: 'Charging Station Guide', category: 'Tutorial', steps: 6, lastModified: '2025-10-15', status: 'active', usageCount: 234 },
];

export default function ContentManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mediaFilter, setMediaFilter] = useState('all');
  const [scriptFilter, setScriptFilter] = useState('all');

  const filteredMedia = mockMedia.filter(file => {
    const matchType = mediaFilter === 'all' || file.type === mediaFilter;
    const matchSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  const filteredScripts = mockScripts.filter(script => {
    const matchStatus = scriptFilter === 'all' || script.status === scriptFilter;
    const matchSearch = script.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-5 w-5 text-primary" />;
      case 'audio': return <Music className="h-5 w-5 text-primary" />;
      case 'image': return <Image className="h-5 w-5 text-primary" />;
      case 'document': return <FileText className="h-5 w-5 text-primary" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      draft: 'secondary',
      archived: 'outline'
    } as const;
    return variants[status as keyof typeof variants] || 'outline';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Content Management</h1>
          <p className="text-muted-foreground">Manage media, scripts, and robot interactions</p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Upload className="h-4 w-4 mr-2" />
            Upload Files
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Create New
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="media" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="media">Media Library</TabsTrigger>
          <TabsTrigger value="scripts">Interaction Scripts</TabsTrigger>
          <TabsTrigger value="products">Product Database</TabsTrigger>
        </TabsList>

        {/* Media Library Tab */}
        <TabsContent value="media" className="space-y-4">
          {/* Toolbar */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search files..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={mediaFilter} onValueChange={setMediaFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="File Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="video">Videos</SelectItem>
                    <SelectItem value="audio">Audio</SelectItem>
                    <SelectItem value="image">Images</SelectItem>
                    <SelectItem value="document">Documents</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Files</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockMedia.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Videos</CardTitle>
                <Video className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockMedia.filter(m => m.type === 'video').length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Images</CardTitle>
                <Image className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockMedia.filter(m => m.type === 'image').length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">84 MB</div>
              </CardContent>
            </Card>
          </div>

          {/* Files Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredMedia.map((file) => (
              <Card key={file.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    {getFileIcon(file.type)}
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-medium text-sm truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{file.size}</p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {file.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Used in {file.usedIn} scripts
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Interaction Scripts Tab */}
        <TabsContent value="scripts" className="space-y-4">
          {/* Toolbar */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search scripts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={scriptFilter} onValueChange={setScriptFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Scripts Table */}
          <Card>
            <CardHeader>
              <CardTitle>Interaction Scripts ({filteredScripts.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Script ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Steps</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Last Modified</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredScripts.map((script) => (
                    <TableRow key={script.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono">{script.id}</TableCell>
                      <TableCell className="font-medium">{script.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{script.category}</Badge>
                      </TableCell>
                      <TableCell>{script.steps} steps</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(script.status)}>
                          {script.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{script.usageCount} times</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {script.lastModified}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Product Database Tab */}
        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Product Database</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Product catalog and AI training data management will be available here.
                This includes vehicle specifications, Q&A data, and comparison talking points.
              </p>
              <div className="mt-4">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
