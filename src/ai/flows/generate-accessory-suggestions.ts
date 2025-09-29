'use server';

/**
 * @fileOverview Accessory suggestion AI agent.
 *
 * - generateAccessorySuggestions - A function that generates accessory suggestions for a given dress.
 * - GenerateAccessorySuggestionsInput - The input type for the generateAccessorySuggestions function.
 * - GenerateAccessorySuggestionsOutput - The return type for the generateAccessorySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAccessorySuggestionsInputSchema = z.object({
  dressDetails: z
    .string()
    .describe('Details of the dress for which to generate accessory suggestions.'),
});
export type GenerateAccessorySuggestionsInput = z.infer<typeof GenerateAccessorySuggestionsInputSchema>;

const GenerateAccessorySuggestionsOutputSchema = z.object({
  accessorySuggestions: z
    .string()
    .describe('A list of accessory suggestions to complement the dress.'),
});
export type GenerateAccessorySuggestionsOutput = z.infer<typeof GenerateAccessorySuggestionsOutputSchema>;

export async function generateAccessorySuggestions(
  input: GenerateAccessorySuggestionsInput
): Promise<GenerateAccessorySuggestionsOutput> {
  return generateAccessorySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAccessorySuggestionsPrompt',
  input: {schema: GenerateAccessorySuggestionsInputSchema},
  output: {schema: GenerateAccessorySuggestionsOutputSchema},
  prompt: `You are a personal stylist. Given the details of a dress, suggest accessories that would complement it.

Dress Details: {{{dressDetails}}}

Suggest accessories that would complete the outfit and enhance the overall look.`,
});

const generateAccessorySuggestionsFlow = ai.defineFlow(
  {
    name: 'generateAccessorySuggestionsFlow',
    inputSchema: GenerateAccessorySuggestionsInputSchema,
    outputSchema: GenerateAccessorySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
