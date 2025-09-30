import { QRCodeDisplay } from '@/components/qr-code-display';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="text-center mb-8">
        <Image
          src="/logo-1.png"
          alt="LinkLeap Logo"
          width={300}
          height={150}
          priority
        />
      </div>
      <QRCodeDisplay />
    </main>
  );
}
