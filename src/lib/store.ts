"use client"

export interface Assessment {
  id: string;
  date: string;
  resumeText: string;
  skills: string[];
  predictedDomain: string;
  confidence: number;
  matchScore: number;
  missingSkills: string[];
  insight?: any;
  careerPaths?: any;
  plan?: any;
}

const STORAGE_KEY = 'career_compass_history';

export function saveAssessment(assessment: Assessment) {
  if (typeof window === 'undefined') return;
  const history = getHistory();
  const newHistory = [assessment, ...history];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
}

export function getHistory(): Assessment[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    return [];
  }
}

export function getAssessmentById(id: string): Assessment | undefined {
  const history = getHistory();
  return history.find(a => a.id === id);
}