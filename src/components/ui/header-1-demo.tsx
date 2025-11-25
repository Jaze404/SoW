'use client';

import React from 'react';

import { Header } from '@/components/ui/header-1';

export default function HeaderDemo() {
  return (
    <div className="w-full">
      <Header />

      <main className="mx-auto mb-12 min-h-screen w-full max-w-3xl px-4 py-12">
        <section className="mb-8 space-y-2">
          <div className="h-6 w-4/6 rounded-md border bg-accent" />
          <div className="h-6 w-1/2 rounded-md border bg-accent" />
        </section>
        <div className="mb-8 flex gap-2">
          <div className="h-3 w-14 rounded-md border bg-accent" />
          <div className="h-3 w-12 rounded-md border bg-accent" />
        </div>

        {Array.from({ length: 7 }).map((_, i) => (
          <div key={`demo-row-${i}`} className="mb-8 space-y-2">
            <div className="h-4 w-full rounded-md border bg-accent" />
            <div className="h-4 w-full rounded-md border bg-accent" />
            <div className="h-4 w-full rounded-md border bg-accent" />
            <div className="h-4 w-1/2 rounded-md border bg-accent" />
          </div>
        ))}
      </main>
    </div>
  );
}



