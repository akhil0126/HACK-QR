'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Download, TrendingUp, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useEvent } from '@/lib/contexts/event-context';

interface Sponsor {
  id: string;
  name: string;
  tier: 'gold' | 'silver' | 'bronze';
  scans: number;
  leads: number;
  joins: string[];
}

// Mock sponsor data
const mockSponsors: Sponsor[] = [
  {
    id: 's1',
    name: 'TechCorp',
    tier: 'gold',
    scans: 348,
    leads: 52,
    joins: ['TechHacks 2024', 'AI Summit 2024'],
  },
  {
    id: 's2',
    name: 'InnovateLabs',
    tier: 'silver',
    scans: 215,
    leads: 31,
    joins: ['TechHacks 2024'],
  },
  {
    id: 's3',
    name: 'CloudBase',
    tier: 'bronze',
    scans: 142,
    leads: 18,
    joins: ['TechHacks 2024', 'StartupWeek 2023'],
  },
];

const chartData = [
  { name: 'TechCorp', scans: 348, leads: 52 },
  { name: 'InnovateLabs', scans: 215, leads: 31 },
  { name: 'CloudBase', scans: 142, leads: 18 },
];

export function SponsorsContent() {
  const { toast } = useToast();
  const { currentEvent } = useEvent();

  // Filter sponsors for current event
  const filteredSponsors = mockSponsors.filter((sponsor) =>
    sponsor.joins.includes(currentEvent?.name || '')
  );

  const handleViewAnalytics = (sponsorName: string) => {
    toast({
      title: 'Analytics Dashboard',
      description: `Showing analytics for ${sponsorName}`,
    });
  };

  const handleDownloadLeads = (sponsorName: string) => {
    toast({
      title: 'Download Started',
      description: `Lead data for ${sponsorName} is being downloaded.`,
    });
  };

  if (!currentEvent) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Please select an event</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Sponsors</h1>
        <p className="text-muted-foreground mt-2">
          Event: <span className="font-semibold">{currentEvent.name}</span> | Track sponsor
          engagement and scan statistics
        </p>
      </div>

      {/* Sponsors Grid */}
      {filteredSponsors.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSponsors.map((sponsor) => (
            <Card key={sponsor.id} className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{sponsor.name}</h3>
                  <Badge
                    variant={sponsor.tier === 'gold' ? 'default' : 'secondary'}
                    className="mt-2 capitalize"
                  >
                    {sponsor.tier} Tier
                  </Badge>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Scans</p>
                  <p className="text-2xl font-bold mt-1">{sponsor.scans}</p>
                </div>
                <div className="bg-muted rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Qualified Leads</p>
                  <p className="text-2xl font-bold mt-1">{sponsor.leads}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent"
                  onClick={() => handleViewAnalytics(sponsor.name)}
                >
                  <TrendingUp className="h-4 w-4" />
                  Analytics
                </Button>
                <Button
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => handleDownloadLeads(sponsor.name)}
                >
                  <Download className="h-4 w-4" />
                  Leads
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No sponsors for this event yet.</p>
        </Card>
      )}

      {/* Engagement Chart */}
      {filteredSponsors.length > 0 && (
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Sponsor Engagement</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="scans" fill="#3b82f6" />
              <Bar dataKey="leads" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  );
}
