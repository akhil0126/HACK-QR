'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { QRManagementContent } from '@/components/qr/qr-management-content';

export default function QRManagementPage() {
  return (
    <AppLayout>
      <QRManagementContent />
    </AppLayout>
  );
}
