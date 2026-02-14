'use server';
/**
 * @fileOverview A Genkit flow for generating an AI-powered natural language explanation of a resume's strengths and weaknesses in relation to a specific career domain.
 *
 * - generateResumeInsight - A function that generates resume insights.
 * - GenerateResumeInsightInput - The input type for the generateResumeInsight function.
 * - GenerateResumeInsightOutput - The return type for the generateResumeInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResumeInsightInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The full text content of the user\'s resume.'),
  predictedDomain: z
    .string()
    .describe('The career domain predicted for the user (e.g., "AI/ML", "Web Development").'),
});
export type GenerateResumeInsightInput = z.infer<
  typeof GenerateResumeInsightInputSchema
>;

const GenerateResumeInsightOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A detailed natural language explanation of the resume\'s strengths and weaknesses in relation to the predicted career domain.'
    ),
});
export type GenerateResumeInsightOutput = z.infer<
  typeof GenerateResumeInsightOutputSchema
>;

export async function generateResumeInsight(
  input: GenerateResumeInsightInput
): Promise<GenerateResumeInsightOutput> {
  return generateResumeInsightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateResumeInsightPrompt',
  input: {schema: GenerateResumeInsightInputSchema},
  output: {schema: GenerateResumeInsightOutputSchema},
  prompt: `You are an AI career mentor specialized in analyzing resumes and providing constructive feedback.

The user has provided their resume text and a predicted career domain. Your task is to analyze the resume text in the context of the predicted career domain and provide a detailed, natural language explanation of:
1. Strengths: What aspects of the resume are strong and relevant for the {{{predictedDomain}}} domain?
2. Weaknesses/Areas for Improvement: What skills or experiences are missing or could be strengthened for the {{{predictedDomain}}} domain?
3. Rationale: Briefly explain why the resume aligns or doesn't align well with the predicted domain.

Be clear, concise, and professional. Focus on actionable insights.

Resume Text:
---
{{{resumeText}}}
---

Predicted Career Domain: {{{predictedDomain}}}`,
});

const generateResumeInsightFlow = ai.defineFlow(
  {
    name: 'generateResumeInsightFlow',
    inputSchema: GenerateResumeInsightInputSchema,
    outputSchema: GenerateResumeInsightOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
