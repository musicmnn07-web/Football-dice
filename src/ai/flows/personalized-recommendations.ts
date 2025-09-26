'use server';

/**
 * @fileOverview Provides personalized recommendations for Redzone Rendezvous app sections based on user browsing history.
 *
 * - getPersonalizedRecommendations - A function that returns personalized recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userHistory: z
    .string()
    .describe("The user's browsing history on the website."),
});
export type PersonalizedRecommendationsInput =
  z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of personalized recommendations for app sections, warnings, and information the user might have missed.'
    ),
});
export type PersonalizedRecommendationsOutput =
  z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `Eres un asistente de IA diseñado para proporcionar recomendaciones personalizadas para el sitio web de la aplicación Redzone Rendezvous.

  Basándote en el historial de navegación del usuario, identifica secciones, advertencias e información que el usuario podría haberse perdido o que encontraría relevante.

  El idioma de respuesta debe ser español.

  Historial del Usuario: {{{userHistory}}}

  Proporciona una lista concisa de recomendaciones para ayudar al usuario a acceder rápidamente a contenido relevante y comprender todos los aspectos de la aplicación.
  Las recomendaciones deben ser específicas, accionables y priorizar la información importante.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
