import { Header } from '@/components/Header';
import { Plus, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { DoseItem } from '@/components/DoseItem'; 
import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header
        title="Home"
        // No back button on Home
        rightContent={
          <Link href="/add-medication" aria-label="Add medication">
            <Plus className="w-6 h-6 text-gray-800" />
          </Link>
        }
      />
      
      <main className="p-4 flex flex-col space-y-8 flex-grow">
        {/* NEXT DOSE Section */}
        <section>
          <p className="text-xs font-semibold uppercase text-gray-500 mb-1">
            Next Dose
          </p>
          <div className="bg-gray-100 p-4 rounded-lg flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Vitamin D</h2>
            <span className="text-2xl font-semibold text-gray-600">2:00 PM</span>
          </div>
        </section>

        {/* TODAY's Doses Section */}
        <section className="bg-white border rounded-lg p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase text-gray-500 mb-2">
            Today
          </p>
          <div className="space-y-2">
            <DoseItem name="Vitamin D" time="2:00 PM" statusIcon={<CheckCircle className="w-5 h-5 text-green-500" />} />
            <DoseItem name="Fish Oil" time="5:00 PM" />
            <DoseItem name="Vitamin B12" time="9:00 PM" />
          </div>

          {/* Streak and Add Button at the bottom of the list card */}
          <div className="flex justify-between items-center pt-4 mt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">5 day streak</p>
            <Link href="/add-medication" aria-label="Add medication">
                <Plus className="w-6 h-6 text-gray-500 hover:text-gray-800" />
            </Link>
          </div>
        </section>
      </main>
      
      {/* This is where a NavBar would typically go */}
    </div>
  );
}