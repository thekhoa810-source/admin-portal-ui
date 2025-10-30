import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity } from 'lucide-react';

export default function Operations() {
  return (
    <div className="animate-fade-in">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6 text-primary" />
            <CardTitle>Operations Center</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Operations management pages coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
