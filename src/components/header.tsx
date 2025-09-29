import React from 'react';

export default function Header() {
  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto">
        <h1 className="text-3xl font-headline tracking-tight text-foreground">
          Chiffon Canvas
        </h1>
      </div>
    </header>
  );
}
