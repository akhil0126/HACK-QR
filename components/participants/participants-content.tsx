'use client';

import { useState, useMemo } from 'react';
import { ParticipantsTable } from './participants-table';
import { QRViewerModal } from './qr-viewer-modal';
import { UploadModal } from './upload-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Upload } from 'lucide-react';
import { Participant } from '@/lib/types';
import { mockParticipants } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useEvent } from '@/lib/contexts/event-context';

export function ParticipantsContent() {
  const { toast } = useToast();
  const { currentEvent } = useEvent();

  const [participants, setParticipants] = useState<Participant[]>(mockParticipants);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedTeam, setSelectedTeam] = useState<string>('all');
  const [qrViewerOpen, setQRViewerOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(
    null
  );

  // Filter by current event first
  const eventParticipants = useMemo(
    () => participants.filter((p) => p.eventId === currentEvent?.id),
    [participants, currentEvent?.id]
  );

  // Get unique teams and roles for this event
  const teams = useMemo(
    () => [...new Set(eventParticipants.map((p) => p.team))],
    [eventParticipants]
  );
  const roles = ['attendee', 'volunteer', 'organizer'];

  // Filter participants by search and selections
  const filteredParticipants = useMemo(() => {
    return eventParticipants.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = selectedRole === 'all' || p.role === selectedRole;
      const matchesTeam = selectedTeam === 'all' || p.team === selectedTeam;
      return matchesSearch && matchesRole && matchesTeam;
    });
  }, [eventParticipants, searchQuery, selectedRole, selectedTeam]);

  const handleViewQR = (participant: Participant) => {
    setSelectedParticipant(participant);
    setQRViewerOpen(true);
  };

  const handleToggleQR = (id: string) => {
    setParticipants(
      participants.map((p) =>
        p.id === id
          ? {
              ...p,
              qrStatus: p.qrStatus === 'active' ? 'disabled' : 'active',
            }
          : p
      )
    );
    toast({
      title: 'QR Status Updated',
      description: 'The participant QR status has been updated.',
    });
  };

  const handleReissueQR = (id: string) => {
    const participant = participants.find((p) => p.id === id);
    if (participant) {
      toast({
        title: 'QR Reissued',
        description: `New QR code issued for ${participant.name}`,
      });
    }
  };

  const handleUpload = async (file: File) => {
    // Mock upload
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast({
      title: 'Upload Successful',
      description: 'Participants have been imported successfully.',
    });
  };

  const handleDownloadQR = (participantId: string) => {
    toast({
      title: 'Download Started',
      description: 'QR code download has started.',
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Participants</h1>
          <p className="text-muted-foreground mt-2">
            Event: <span className="font-semibold">{currentEvent.name}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setUploadModalOpen(true)}
            variant="outline"
            className="gap-2 bg-transparent"
          >
            <Upload className="h-4 w-4" />
            Upload CSV
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Participant
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
        />
        <Select value={selectedRole} onValueChange={setSelectedRole}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            {roles.map((role) => (
              <SelectItem key={role} value={role}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedTeam} onValueChange={setSelectedTeam}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by team" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Teams</SelectItem>
            {teams.map((team) => (
              <SelectItem key={team} value={team}>
                {team}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        Showing {filteredParticipants.length} of {eventParticipants.length} participants
      </p>

      {/* Participants Table */}
      <ParticipantsTable
        participants={filteredParticipants}
        onViewQR={handleViewQR}
        onToggleQR={handleToggleQR}
        onReissueQR={handleReissueQR}
      />

      {/* Modals */}
      <QRViewerModal
        open={qrViewerOpen}
        onOpenChange={setQRViewerOpen}
        participant={selectedParticipant}
        onDownload={handleDownloadQR}
      />
      <UploadModal
        open={uploadModalOpen}
        onOpenChange={setUploadModalOpen}
        onUpload={handleUpload}
      />
    </div>
  );
}
