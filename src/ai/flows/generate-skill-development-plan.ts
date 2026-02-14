'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating a personalized skill development plan.
 *
 * - generateSkillDevelopmentPlan - A function that orchestrates the generation of a skill development plan.
 * - GenerateSkillDevelopmentPlanInput - The input type for the generateSkillDevelopmentPlan function.
 * - GenerateSkillDevelopmentPlanOutput - The return type for the generateSkillDevelopmentPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateSkillDevelopmentPlanInputSchema = z.object({
  predictedCareerDomain: z.string().describe('The career domain predicted for the user (e.g., "AI/ML", "Web Development").'),
  identifiedSkillGaps: z.array(z.string()).describe('A list of skills identified as missing or needing improvement for the predicted career domain.'),
  currentSkills: z.array(z.string()).optional().describe('An optional list of skills the user currently possesses, to help tailor recommendations.'),
  userLearningPreferences: z.string().optional().describe('Optional user preferences for learning (e.g., "hands-on projects", "online courses", "certifications").'),
});
export type GenerateSkillDevelopmentPlanInput = z.infer<typeof GenerateSkillDevelopmentPlanInputSchema>;

const GenerateSkillDevelopmentPlanOutputSchema = z.object({
  developmentPlan: z.array(z.object({
    skillName: z.string().describe('The name of the specific skill to prioritize.'),
    importanceExplanation: z.string().describe('An explanation of why this skill is important for the predicted career domain.'),
    recommendedResources: z.array(z.object({
      resourceType: z.string().describe('The type of learning resource (e.g., "Online Course", "Project", "Certification", "Book", "Community").'),
      suggestion: z.string().describe('A specific suggestion for the resource (e.g., "Complete \'Python for Data Science\' on Coursera", "Build a portfolio project: e-commerce website", "Obtain AWS Certified Developer - Associate").'),
      platformOrTool: z.string().optional().describe('The platform or tool associated with the resource (e.g., "Coursera", "GitHub", "AWS").'),
    })).describe('A list of recommended learning resources for this skill.'),
  })).describe('A personalized skill development plan, listing prioritized skills and learning resources.'),
});
export type GenerateSkillDevelopmentPlanOutput = z.infer<typeof GenerateSkillDevelopmentPlanOutputSchema>;

export async function generateSkillDevelopmentPlan(input: GenerateSkillDevelopmentPlanInput): Promise<GenerateSkillDevelopmentPlanOutput> {
  return generateSkillDevelopmentPlanFlow(input);
}

const skillDevelopmentPlanPrompt = ai.definePrompt({
  name: 'skillDevelopmentPlanPrompt',
  input: { schema: GenerateSkillDevelopmentPlanInputSchema },
  output: { schema: GenerateSkillDevelopmentPlanOutputSchema },
  prompt: `You are an expert career mentor specialized in creating personalized skill development plans.
Your goal is to help users bridge their skill gaps and advance in their predicted career domain.

Based on the provided information, generate a comprehensive skill development plan.
For each identified skill gap, recommend specific skills to prioritize, explain their importance, and suggest diverse types of learning resources tailored to the user's preferences if provided.

Here's the user's information:
Predicted Career Domain: {{{predictedCareerDomain}}}
Identified Skill Gaps: {{#each identifiedSkillGaps}}- {{{this}}}
{{/each}}
{{#if currentSkills}}
Current Skills: {{#each currentSkills}}- {{{this}}}
{{/each}}
{{/if}}
{{#if userLearningPreferences}}
User Learning Preferences: {{{userLearningPreferences}}}
{{/if}}

For each skill in the development plan, ensure you:
1. Identify a specific skill to prioritize that addresses the gap.
2. Explain clearly why this skill is important for success in the "{{{predictedCareerDomain}}}" domain.
3. Suggest 2-3 diverse types of learning resources (e.g., online courses, hands-on projects, certifications, books, communities) with specific examples and platforms.

Example resource types and suggestions:
- Online Course: Complete "Deep Learning Specialization" on Coursera.
- Project: Build a real-time chat application using WebSockets and Node.js.
- Certification: Obtain "Google Cloud Professional Data Engineer" certification.
- Book: Read "Clean Code: A Handbook of Agile Software Craftsmanship".
- Community: Participate in Kaggle competitions or attend local meetups.

Generate the development plan in a structured JSON format according to the output schema.`,
});

const generateSkillDevelopmentPlanFlow = ai.defineFlow(
  {
    name: 'generateSkillDevelopmentPlanFlow',
    inputSchema: GenerateSkillDevelopmentPlanInputSchema,
    outputSchema: GenerateSkillDevelopmentPlanOutputSchema,
  },
  async (input) => {
    const { output } = await skillDevelopmentPlanPrompt(input);
    return output!;
  }
);
