import { Button } from '@/components/Button';
import { Pill } from 'lucide-react';
import Link from 'next/link';

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      {/* App Name and Icon */}
      <Pill className="w-20 h-20 mb-4 text-gray-800" />
      <h1 className="text-4xl font-bold mb-10 tracking-wider">MEDILOG</h1>

      {/* Main Text */}
      <p className="text-3xl font-light leading-snug mb-20 max-w-xs">
        Never miss a dose again
      </p>

      {/* Call to Action Button */}
      {/* Link to the Home screen (or Add Medication screen on first launch) */}
      <Link href="/home" className="w-full">
        <Button>
          Log Your First Medication
        </Button>
      </Link>
    </div>
  );
}