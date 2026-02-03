import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Scan } from '@/lib/types';

interface RecentActivityProps {
  scans: Scan[];
}

export function RecentActivity({ scans }: RecentActivityProps) {
  return (
    <Card className="p-6">
      <h3 className="font-semibold mb-4">Recent Activity</h3>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Participant</TableHead>
              <TableHead>Event</TableHead>
              <TableHead>Zone</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scans.map((scan) => (
              <TableRow key={scan.id}>
                <TableCell className="font-medium">
                  {scan.participantName}
                </TableCell>
                <TableCell>{scan.eventName}</TableCell>
                <TableCell>{scan.zone}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(scan.timestamp).toLocaleTimeString()}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      scan.result === 'valid' ? 'default' : 'destructive'
                    }
                  >
                    {scan.result === 'valid' ? '✓ Valid' : '✗ Invalid'}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
