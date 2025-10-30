import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export default function Business() {
  return (
    <div className="animate-fade-in">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-primary" />
            <CardTitle>Business Intelligence</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Business analytics pages coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
