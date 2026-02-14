'use server';
/**
 * @fileOverview A Genkit flow for exploring potential career paths based on user skills and career insights.
 *
 * - exploreCareerPaths - A function that leverages AI to suggest relevant career paths.
 * - ExploreCareerPathsInput - The input type for the exploreCareerPaths function.
 * - ExploreCareerPathsOutput - The return type for the exploreCareerPaths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExploreCareerPathsInputSchema = z.object({
  currentSkills: z
    .array(z.string())
    .describe('A list of the user\u0027s current skills.'),
  predictedCareerDomain: z
    .string()
    .describe('The career domain predicted for the user (e.g., \"AI/ML\", \"Web Development\").'),
  skillGaps: z
    .array(z.string())
    .describe('A list of skills identified as missing for the predicted domain.'),
});
export type ExploreCareerPathsInput = z.infer<typeof ExploreCareerPathsInputSchema>;

const CareerPathSchema = z.object({
  title: z.string().describe('The title of the career path (e.g., \"AI Engineer\").'),
  overview: z.string().describe('A brief overview of typical roles and responsibilities in this career path.'),
  requiredSkills: z
    .array(z.string())
    .describe('A list of key skills required for this career path.'),
  growthOpportunities: z
    .string()
    .describe('Potential growth opportunities and career progression within this path.'),
});

const ExploreCareerPathsOutputSchema = z.object({
  careerPaths: z
    .array(CareerPathSchema)
    .min(2)
    .max(3)
    .describe('An array of 2-3 relevant potential career paths.'),
});
export type ExploreCareerPathsOutput = z.infer<typeof ExploreCareerPathsOutputSchema>;

export async function exploreCareerPaths(
  input: ExploreCareerPathsInput
): Promise<ExploreCareerPathsOutput> {
  return exploreCareerPathsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'exploreCareerPathsPrompt',
  input: {schema: ExploreCareerPathsInputSchema},
  output: {schema: ExploreCareerPathsOutputSchema},
  prompt: `As an expert career mentor, your task is to suggest 2-3 relevant potential career paths for a user, based on their current skills, predicted career domain, and identified skill gaps.

Provide an overview of typical roles for each path, the key skills required, and potential growth opportunities.

Ensure that the suggested career paths are closely related to the user's predicted career domain and take into account their existing skills, while also addressing skill gaps where appropriate for career progression.

User Information:
- Current Skills: {{{currentSkills}}}
- Predicted Career Domain: {{{predictedCareerDomain}}}
- Identified Skill Gaps: {{{skillGaps}}}

Consider these details and propose career paths that are realistic and actionable. Each career path should be a JSON object with 'title', 'overview', 'requiredSkills' (as an array of strings), and 'growthOpportunities'. The final output should be a JSON array containing 2 to 3 such career path objects.`,
});

const exploreCareerPathsFlow = ai.defineFlow(
  {
    name: 'exploreCareerPathsFlow',
    inputSchema: ExploreCareerPathsInputSchema,
    outputSchema: ExploreCareerPathsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
