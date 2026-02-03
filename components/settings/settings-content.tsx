'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, LogOut } from 'lucide-react';
import { mockCurrentUser } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useEvent } from '@/lib/contexts/event-context';

export function SettingsContent() {
  const { currentEvent } = useEvent();
  const { toast } = useToast();
  const [profileData, setProfileData] = useState({
    name: mockCurrentUser.name,
    email: mockCurrentUser.email,
  });
  const [brandingData, setBrandingData] = useState({
    organizationName: 'HackQR Platform',
    primaryColor: '#3b82f6',
  });
  const [whiteLabelEnabled, setWhiteLabelEnabled] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleProfileChange = (field: string, value: string) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBrandingChange = (field: string, value: string) => {
    setBrandingData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast({
      title: 'Profile Updated',
      description: 'Your profile has been saved successfully.',
    });
  };

  const handleSaveBranding = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast({
      title: 'Branding Updated',
      description: 'Event branding has been saved successfully.',
    });
  };

  const handleLogout = () => {
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your admin profile and event branding{currentEvent && ` for ${currentEvent.name}`}
        </p>
      </div>

      {/* Profile Section */}
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold">Admin Profile</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your account information
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage
              src={mockCurrentUser.avatar || '/placeholder.svg'}
              alt={mockCurrentUser.name}
            />
            <AvatarFallback>
              {mockCurrentUser.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{mockCurrentUser.name}</p>
            <p className="text-sm text-muted-foreground">{mockCurrentUser.email}</p>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={profileData.name}
              onChange={(e) => handleProfileChange('name', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={profileData.email}
              onChange={(e) => handleProfileChange('email', e.target.value)}
              className="mt-2"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={handleSaveProfile} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Profile'}
          </Button>
        </div>
      </Card>

      {/* Branding Section */}
      {currentEvent && (
        <Card className="p-6 space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Event Branding</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Customize branding for {currentEvent.name}
            </p>
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <Label htmlFor="org-name">Organization Name</Label>
              <Input
                id="org-name"
                value={brandingData.organizationName}
                onChange={(e) => handleBrandingChange('organizationName', e.target.value)}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="color">Primary Color</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="color"
                  type="color"
                  value={brandingData.primaryColor}
                  onChange={(e) => handleBrandingChange('primaryColor', e.target.value)}
                  className="w-16 h-10"
                />
                <Input
                  type="text"
                  value={brandingData.primaryColor}
                  onChange={(e) => handleBrandingChange('primaryColor', e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="logo">Event Logo</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-muted/50 mt-2">
                <Upload className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to upload logo</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSaveBranding} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Branding'}
            </Button>
          </div>
        </Card>
      )}

      {/* White-label Section */}
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold">White Label</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Remove HackQR branding from your event portal
          </p>
        </div>

        <Separator />

        <Alert>
          <AlertDescription>
            White label mode hides all HackQR branding and shows only your custom branding.
            Premium feature.
          </AlertDescription>
        </Alert>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Enable White Label</p>
            <p className="text-sm text-muted-foreground">
              {whiteLabelEnabled ? 'Enabled' : 'Disabled'}
            </p>
          </div>
          <Switch checked={whiteLabelEnabled} onCheckedChange={setWhiteLabelEnabled} />
        </div>
      </Card>

      {/* Logout Section */}
      <Card className="p-6 space-y-6 border-red-200 dark:border-red-800">
        <div>
          <h2 className="text-xl font-semibold">Account</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Sign out of your admin account
          </p>
        </div>

        <Separator className="bg-red-200 dark:bg-red-800" />

        <Button
          onClick={handleLogout}
          variant="destructive"
          className="gap-2"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </Card>
    </div>
  );
}
