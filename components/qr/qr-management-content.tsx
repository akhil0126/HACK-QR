'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Download } from 'lucide-react';
import { mockParticipants } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useEvent } from '@/lib/contexts/event-context';

export function QRManagementContent() {
  const { toast } = useToast();
  const { currentEvent } = useEvent();
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter participants by current event and QR status
  const filteredParticipants = useMemo(() => {
    return mockParticipants
      .filter((p) => p.eventId === currentEvent?.id)
      .filter((p) => statusFilter === 'all' || p.qrStatus === statusFilter);
  }, [currentEvent?.id, statusFilter]);

  const handleDownloadQR = (participantId: string, participantName: string) => {
    toast({
      title: 'Download Started',
      description: `QR code for ${participantName} is being downloaded.`,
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
        <h1 className="text-3xl font-bold">QR Management</h1>
        <p className="text-muted-foreground mt-2">
          Event: <span className="font-semibold">{currentEvent.name}</span>
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All QR Codes</SelectItem>
            <SelectItem value="active">Active Only</SelectItem>
            <SelectItem value="disabled">Disabled Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        Showing {filteredParticipants.length} QR codes
      </p>

      {/* QR Grid */}
      {filteredParticipants.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredParticipants.map((participant) => (
            <Card
              key={participant.id}
              className="p-4 flex flex-col items-center gap-4 hover:shadow-lg transition-shadow"
            >
              {/* QR Code */}
              {participant.qrCode && (
                <div
                  className={`p-3 bg-white rounded-lg border-2 border-border ${
                    participant.qrStatus === 'disabled' ? 'opacity-50' : ''
                  }`}
                >
                  <Image
                    src={participant.qrCode || '/placeholder.svg'}
                    alt={`QR code for ${participant.name}`}
                    width={150}
                    height={150}
                    priority
                  />
                </div>
              )}

              {/* Info */}
              <div className="text-center w-full">
                <p className="font-semibold text-sm">{participant.name}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {participant.team}
                </p>
              </div>

              {/* Status Badge */}
              <div>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    participant.qrStatus === 'active'
                      ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
                  }`}
                >
                  {participant.qrStatus === 'active' ? 'Active' : 'Disabled'}
                </span>
              </div>

              {/* Download Button */}
              <Button
                size="sm"
                className="w-full gap-2"
                onClick={() =>
                  handleDownloadQR(participant.id, participant.name)
                }
                disabled={participant.qrStatus === 'disabled'}
              >
                <Download className="h-3 w-3" />
                Download
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">
            No QR codes found for the selected filters.
          </p>
        </Card>
      )}
    </div>
  );
}
