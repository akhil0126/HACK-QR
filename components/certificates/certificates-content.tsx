'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, FileText, Download } from 'lucide-react';
import { mockCertificates } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useEvent } from '@/lib/contexts/event-context';

export function CertificatesContent() {
  const { toast } = useToast();
  const { currentEvent } = useEvent();
  const [generateModalOpen, setGenerateModalOpen] = useState(false);
  const [organizerName, setOrganizerName] = useState('');
  const [signatureFile, setSignatureFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateCertificates = async () => {
    if (!organizerName.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter the organizer name.',
        variant: 'destructive',
      });
      return;
    }

    setIsGenerating(true);
    // Mock generation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsGenerating(false);

    toast({
      title: 'Certificates Generated',
      description: `Certificates have been generated for ${currentEvent?.name}.`,
    });

    setGenerateModalOpen(false);
    setOrganizerName('');
    setSignatureFile(null);
  };

  const handleDownloadTemplate = () => {
    toast({
      title: 'Download Started',
      description: 'Certificate template is being downloaded.',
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
          <h1 className="text-3xl font-bold">Certificates</h1>
          <p className="text-muted-foreground mt-2">
            Event: <span className="font-semibold">{currentEvent.name}</span>
          </p>
        </div>
        <Button onClick={() => setGenerateModalOpen(true)} className="gap-2">
          <FileText className="h-4 w-4" />
          Generate Certificates
        </Button>
      </div>

      {/* Certificate Template for Current Event */}
      <div className="grid gap-6 md:grid-cols-2">
        {[currentEvent].map((event) => {
          const certificate = mockCertificates.find(
            (c) => c.eventId === event.id
          );

          return (
            <Card key={event.id} className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{event.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Certificate Template
                  </p>
                </div>
                <Badge variant={certificate?.status === 'generated' ? 'default' : 'secondary'}>
                  {certificate?.status === 'generated' ? 'Generated' : 'Pending'}
                </Badge>
              </div>

              {/* Certificate Preview */}
              <div className="bg-muted rounded-lg p-8 text-center space-y-2 min-h-48 flex flex-col items-center justify-center">
                <p className="text-muted-foreground text-sm">Certificate Preview</p>
                <p className="font-serif text-lg">Certificate of Completion</p>
                <p className="text-sm text-muted-foreground">{event.name}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent"
                  onClick={handleDownloadTemplate}
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>

              {certificate?.status === 'generated' && (
                <p className="text-xs text-green-600 dark:text-green-400">
                  ✓ Generated on {new Date(certificate.generatedAt || '').toLocaleDateString()}
                </p>
              )}
            </Card>
          );
        })}
      </div>

      {/* Generate Modal */}
      <Dialog open={generateModalOpen} onOpenChange={setGenerateModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Generate Certificates</DialogTitle>
            <DialogDescription>
              Create completion certificates for all participants
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <Alert>
              <AlertDescription>
                This will generate certificates for all {currentEvent.participantCount} participants
              </AlertDescription>
            </Alert>

            <div>
              <Label htmlFor="organizer">Organizer Name</Label>
              <Input
                id="organizer"
                placeholder="Enter organizer name"
                value={organizerName}
                onChange={(e) => setOrganizerName(e.target.value)}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="signature">Signature (Optional)</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-muted/50 mt-2">
                <Upload className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {signatureFile ? signatureFile.name : 'Click to upload signature'}
                </p>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setSignatureFile(e.target.files?.[0] || null)}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setGenerateModalOpen(false)}
              className="bg-transparent"
            >
              Cancel
            </Button>
            <Button onClick={handleGenerateCertificates} disabled={isGenerating}>
              {isGenerating ? 'Generating...' : 'Generate'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
