"use client"

import { useState, useTransition } from 'react';
import { WandSparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getAccessorySuggestions } from '@/app/actions';

export function StyleSuggestions({ dressDetails }: { dressDetails: string }) {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState('');
  const [error, setError] = useState('');

  const handleClick = () => {
    setError('');
    setSuggestions('');
    startTransition(async () => {
      const result = await getAccessorySuggestions({ dressDetails });
      if (result.accessorySuggestions.startsWith('Sorry')) {
        setError(result.accessorySuggestions);
      } else {
        setSuggestions(result.accessorySuggestions);
      }
    });
  };

  return (
    <Card className="bg-card/70 border-border/50">
      <CardHeader>
        <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-md">
                <WandSparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className='flex-1'>
                <CardTitle className="font-headline">AI Stylist</CardTitle>
                <CardDescription>Get accessory ideas for this dress.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Button onClick={handleClick} disabled={isPending} className="w-full sm:w-auto">
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
          Generate Suggestions
        </Button>

        {isPending && <p className="mt-4 text-sm text-muted-foreground animate-pulse">Our AI stylist is thinking...</p>}

        {error && (
            <div className="mt-4 p-4 bg-destructive/10 rounded-lg text-destructive-foreground">
                <p className="text-sm">{error}</p>
            </div>
        )}
        
        {suggestions && (
          <div className="mt-4 p-4 bg-secondary/80 rounded-lg">
            <h4 className="font-semibold mb-2 text-secondary-foreground font-headline">Accessory Ideas:</h4>
            <p className="text-secondary-foreground whitespace-pre-wrap text-sm">{suggestions}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
