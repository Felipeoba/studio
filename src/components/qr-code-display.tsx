'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function QRCodeDisplay() {
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  useEffect(() => {
    // This code runs only on the client, after the component has mounted.
    const url = `${window.location.origin}/links`;
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(url)}`;
    setQrCodeUrl(qrApiUrl);
  }, []);

  return (
    <Card className="w-full max-w-sm shadow-2xl bg-card">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Aponte sua câmera aqui</CardTitle>
        <CardDescription>Para descobrir um mundo de conhecimento!</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center p-6">
        {qrCodeUrl ? (
          <Link href="/links" aria-label="Ir para a página de links">
            <Image
              src={qrCodeUrl}
              alt="QR Code para a página de cursos"
              width={256}
              height={256}
              className="rounded-lg border-4 border-card-foreground/10"
              priority
            />
          </Link>
        ) : (
          <Skeleton className="h-64 w-64 rounded-lg" />
        )}
      </CardContent>
    </Card>
  );
}
