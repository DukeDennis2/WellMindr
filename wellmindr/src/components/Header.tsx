import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface HeaderProps {
  title: string;
  backHref?: string;
  rightContent?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, backHref, rightContent }) => {
  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-100">
      <div className="w-8">
        {backHref && (
          <Link href={backHref} aria-label="Go back">
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </Link>
        )}
      </div>
      <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      <div className="w-8 flex justify-end">
        {/* Used for the plus icon or other actions */}
        {rightContent}
      </div>
    </header>
  );
};