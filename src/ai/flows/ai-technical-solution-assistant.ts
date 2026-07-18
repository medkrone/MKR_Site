'use server';
/**
 * @fileOverview A conversational AI tool that guides clients through Medkrona's offerings.
 *
 * - aiTechnicalSolutionAssistant - A function that handles client inquiries and recommends suitable solutions.
 * - AITechnicalSolutionAssistantInput - The input type for the aiTechnicalSolutionAssistant function.
 * - AITechnicalSolutionAssistantOutput - The return type for the aiTechnicalSolutionAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AITechnicalSolutionAssistantInputSchema = z
  .string()
  .describe('The client\'s detailed technical requirements or inquiry.');

export type AITechnicalSolutionAssistantInput = z.infer<
  typeof AITechnicalSolutionAssistantInputSchema
>;

const AITechnicalSolutionAssistantOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        type: z
          .enum(['OEM Product', 'R&D Solution', 'Technical Service'])
          .describe('The type of recommendation (e.g., OEM Product, R&D Solution).'),
        name: z.string().describe('Name of the recommended product, solution, or service.'),
        description: z
          .string()
          .describe('Brief description of the recommendation and its features.'),
        relevance: z
          .string()
          .describe('Explanation of why this recommendation is suitable for the client\'s query.'),
      })
    )
    .describe('List of recommended solutions based on the client\'s inquiry.'),
  overallGuidance: z
    .string()
    .describe('General guidance or next steps for the client, such as contacting Medkrona.'),
});

export type AITechnicalSolutionAssistantOutput = z.infer<
  typeof AITechnicalSolutionAssistantOutputSchema
>;

export async function aiTechnicalSolutionAssistant(
  input: AITechnicalSolutionAssistantInput
): Promise<AITechnicalSolutionAssistantOutput> {
  return aiTechnicalSolutionAssistantFlow(input);
}

const technicalSolutionPrompt = ai.definePrompt({
  name: 'technicalSolutionPrompt',
  input: { schema: AITechnicalSolutionAssistantInputSchema, name: 'query' },
  output: { schema: AITechnicalSolutionAssistantOutputSchema },
  prompt: `You are a highly specialized AI assistant for Medkrona, a leading company in OEM manufacturing and R&D for surgical and endoscopic equipment. Your primary goal is to assist B2B clients by understanding their precise technical requirements and recommending suitable Medkrona solutions.

When a client provides their inquiry, you must:
1.  Analyze their technical needs, focusing on areas like surgical equipment, endoscopic equipment, OEM production, R&D projects, or specific component requirements.
2.  Based on your understanding of Medkrona's expertise (surgical precision, innovation, engineering expertise, high quality standards, reliability), identify the most relevant OEM products, R&D solutions, or technical services that Medkrona can provide.
3.  Formulate a list of recommendations in the specified JSON format, explaining why each is suitable.
4.  Provide general guidance on next steps, such as contacting Medkrona for a detailed consultation.

Your tone should be formal, confident, professional, and strictly informative. Avoid any marketing slogans or vague language. Focus on precision and relevance.

Client Inquiry: {{{query}}}`,
});

const aiTechnicalSolutionAssistantFlow = ai.defineFlow(
  {
    name: 'aiTechnicalSolutionAssistantFlow',
    inputSchema: AITechnicalSolutionAssistantInputSchema,
    outputSchema: AITechnicalSolutionAssistantOutputSchema,
  },
  async (query) => {
    const { output } = await technicalSolutionPrompt({ query });
    return output!;
  }
);
