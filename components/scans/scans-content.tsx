'use client';

import { useState, useMemo } from 'react';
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
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Download, ChevronUp, ChevronDown } from 'lucide-react';
import { Scan } from '@/lib/types';
import { mockScans } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useEvent } from '@/lib/contexts/event-context';

type SortField = 'timestamp' | 'participantName' | 'result';
type SortOrder = 'asc' | 'desc';

export function ScansContent() {
  const { toast } = useToast();
  const { currentEvent } = useEvent();
  const [searchQuery, setSearchQuery] = useState('');
  const [resultFilter, setResultFilter] = useState('all');
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Filter and sort scans for current event
  const filteredScans = useMemo(() => {
    let filtered = mockScans.filter((scan) => {
      const matchesEvent = scan.eventId === currentEvent?.id;
      const matchesSearch =
        scan.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scan.zone.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesResult =
        resultFilter === 'all' || scan.result === resultFilter;
      return matchesEvent && matchesSearch && matchesResult;
    });

    if (!currentEvent) return [];

    // Sort
    filtered.sort((a, b) => {
      let aValue: string | number = '';
      let bValue: string | number = '';

      switch (sortField) {
        case 'timestamp':
          aValue = new Date(a.timestamp).getTime();
          bValue = new Date(b.timestamp).getTime();
          break;
        case 'participantName':
          aValue = a.participantName;
          bValue = b.participantName;
          break;
        case 'result':
          aValue = a.result;
          bValue = b.result;
          break;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return sortOrder === 'asc'
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });

    return filtered;
  }, [currentEvent, searchQuery, resultFilter, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleExport = () => {
    toast({
      title: 'Export Started',
      description: 'Scan logs are being exported as CSV.',
    });
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? (
      <ChevronUp className="h-4 w-4" />
    ) : (
      <ChevronDown className="h-4 w-4" />
    );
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Scans & Logs</h1>
          <p className="text-muted-foreground mt-2">
            Event: <span className="font-semibold">{currentEvent.name}</span> | Real-time scan logs
          </p>
        </div>
        <Button
          onClick={handleExport}
          variant="outline"
          className="gap-2 bg-transparent"
        >
          <Download className="h-4 w-4" />
          Export Logs
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search by participant or zone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
        />
        <Select value={resultFilter} onValueChange={setResultFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by result" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Results</SelectItem>
            <SelectItem value="valid">Valid Only</SelectItem>
            <SelectItem value="invalid">Invalid Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        Showing {filteredScans.length} scans
      </p>

      {/* Scans Table */}
      <Card className="p-6 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <button
                  onClick={() => handleSort('participantName')}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  Participant
                  <SortIcon field="participantName" />
                </button>
              </TableHead>
              <TableHead>Event</TableHead>
              <TableHead>Zone</TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort('timestamp')}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  Timestamp
                  <SortIcon field="timestamp" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort('result')}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  Result
                  <SortIcon field="result" />
                </button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredScans.map((scan) => (
              <TableRow key={scan.id}>
                <TableCell className="font-medium">
                  {scan.participantName}
                </TableCell>
                <TableCell>{scan.eventName}</TableCell>
                <TableCell>{scan.zone}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(scan.timestamp).toLocaleString()}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={scan.result === 'valid' ? 'default' : 'destructive'}
                  >
                    {scan.result === 'valid' ? '✓ Valid' : '✗ Invalid'}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredScans.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No scans found.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
