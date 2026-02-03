import { Card } from '@/components/ui/card';
import { Users, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

interface StatsCardsProps {
  totalParticipants: number;
  activeEvents: number;
  totalScansToday: number;
  invalidScanAttempts: number;
}

export function StatsCards({
  totalParticipants,
  activeEvents,
  totalScansToday,
  invalidScanAttempts,
}: StatsCardsProps) {
  const stats = [
    {
      icon: Users,
      label: 'Total Participants',
      value: totalParticipants.toLocaleString(),
      color: 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400',
    },
    {
      icon: Calendar,
      label: 'Active Events',
      value: activeEvents,
      color: 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400',
    },
    {
      icon: TrendingUp,
      label: 'Total Scans Today',
      value: totalScansToday.toLocaleString(),
      color: 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400',
    },
    {
      icon: AlertCircle,
      label: 'Invalid Scan Attempts',
      value: invalidScanAttempts,
      color: 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className={`rounded-lg p-3 ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
