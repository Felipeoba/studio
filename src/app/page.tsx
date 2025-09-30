import { QRCodeDisplay } from '@/components/qr-code-display';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold font-headline text-primary">LinkLeap</h1>
        <p className="text-lg text-muted-foreground mt-2">Sua jornada para o conhecimento começa com um scan.</p>
      </div>
      <QRCodeDisplay />
    </main>
  );
}
