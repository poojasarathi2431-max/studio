'use server'

import { generateAccessorySuggestions, type GenerateAccessorySuggestionsInput, type GenerateAccessorySuggestionsOutput } from '@/ai/flows/generate-accessory-suggestions';

export async function getAccessorySuggestions(input: GenerateAccessorySuggestionsInput): Promise<GenerateAccessorySuggestionsOutput> {
    try {
        const result = await generateAccessorySuggestions(input);
        return result;
    } catch (error) {
        console.error("Error generating accessory suggestions:", error);
        return { accessorySuggestions: 'Sorry, I couldn\'t come up with any suggestions right now. Please try again later.' };
    }
}
