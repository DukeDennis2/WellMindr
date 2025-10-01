import React from 'react';

interface DoseItemProps {
  name: string;
  time: string;
  statusIcon?: React.ReactNode;
}

// Ensure it uses 'export const' or 'export function'
export const DoseItem: React.FC<DoseItemProps> = ({ name, time, statusIcon }) => (
  <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
    <div className="flex flex-col">
      <span className="text-lg font-medium text-gray-800">{name}</span>
    </div>
    <div className="flex items-center space-x-4">
      <span className="text-lg text-gray-500 font-medium">{time}</span>
      {statusIcon}
    </div>
  </div>
);