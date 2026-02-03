'use client';

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { Participant } from '@/lib/types';

interface QRViewerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  participant: Participant | null;
  onDownload: (participantId: string) => void;
}

export function QRViewerModal({
  open,
  onOpenChange,
  participant,
  onDownload,
}: QRViewerModalProps) {
  if (!participant) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>QR Code</DialogTitle>
          <DialogDescription>
            QR code for {participant.name}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-6 py-6">
          {/* QR Code */}
          {participant.qrCode && (
            <div className="p-4 bg-white rounded-lg border border-border">
              <Image
                src={participant.qrCode || "/placeholder.svg"}
                alt={`QR code for ${participant.name}`}
                width={200}
                height={200}
                priority
              />
            </div>
          )}

          {/* Participant Info */}
          <div className="text-center w-full">
            <p className="font-semibold">{participant.name}</p>
            <p className="text-sm text-muted-foreground">{participant.email}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Team: {participant.team}
            </p>
          </div>

          {/* Download Button */}
          <Button
            onClick={() => onDownload(participant.id)}
            className="w-full gap-2"
          >
            <Download className="h-4 w-4" />
            Download QR Code
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
