'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if authenticated
    const isAuthenticated = typeof window !== 'undefined' && 
      sessionStorage.getItem('authenticated');
    
    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">HackQR Admin Portal</h1>
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  );
}
