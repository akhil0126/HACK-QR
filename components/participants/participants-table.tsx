'use client';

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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Participant } from '@/lib/types';
import { MoreVertical, Eye, ToggleLeft, RotateCcw } from 'lucide-react';

interface ParticipantsTableProps {
  participants: Participant[];
  onViewQR: (participant: Participant) => void;
  onToggleQR: (id: string) => void;
  onReissueQR: (id: string) => void;
}

export function ParticipantsTable({
  participants,
  onViewQR,
  onToggleQR,
  onReissueQR,
}: ParticipantsTableProps) {
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'organizer':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200';
      case 'volunteer':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200';
      case 'attendee':
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  return (
    <Card className="p-6">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Team</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>QR Status</TableHead>
              <TableHead>Attendance %</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {participants.map((participant) => (
              <TableRow key={participant.id}>
                <TableCell className="font-medium">{participant.name}</TableCell>
                <TableCell className="text-sm">{participant.email}</TableCell>
                <TableCell>{participant.team}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={getRoleColor(participant.role)}>
                    {participant.role.charAt(0).toUpperCase() +
                      participant.role.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      participant.qrStatus === 'active' ? 'default' : 'secondary'
                    }
                  >
                    {participant.qrStatus === 'active' ? 'Active' : 'Disabled'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{
                          width: `${participant.attendancePercentage}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium">
                      {participant.attendancePercentage}%
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => onViewQR(participant)}
                        className="flex items-center gap-2"
                      >
                        <Eye className="h-4 w-4" />
                        View QR
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onToggleQR(participant.id)}
                        className="flex items-center gap-2"
                      >
                        <ToggleLeft className="h-4 w-4" />
                        {participant.qrStatus === 'active'
                          ? 'Disable QR'
                          : 'Enable QR'}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onReissueQR(participant.id)}
                        className="flex items-center gap-2"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Reissue QR
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
