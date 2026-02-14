"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileText, Upload, Sparkles, Loader2, ArrowRight, AlertCircle } from 'lucide-react';
import { extractSkillsFromText, predictDomain, DOMAIN_SKILLS } from '@/lib/career-data';
import { saveAssessment, Assessment } from '@/lib/store';
import { generateResumeInsight } from '@/ai/flows/generate-resume-insight-flow';
import { exploreCareerPaths } from '@/ai/flows/explore-career-paths';
import { generateSkillDevelopmentPlan } from '@/ai/flows/generate-skill-development-plan';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AnalyzePage() {
  const [resumeText, setResumeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'text/plain') {
      setError('Currently only .txt files are supported for direct parsing. Please paste your resume text below for other formats.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setResumeText(event.target?.result as string);
      setError(null);
    };
    reader.readAsText(file);
  };

  const handleAnalysis = async () => {
    if (resumeText.length < 50) {
      setError('Please provide a more detailed resume description (minimum 50 characters).');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const skills = extractSkillsFromText(resumeText);
      const prediction = predictDomain(skills);
      
      const missingSkills = DOMAIN_SKILLS[prediction.domain].filter(s => !skills.includes(s));

      // Use AI flows for enhanced insights
      const insight = await generateResumeInsight({
        resumeText,
        predictedDomain: prediction.domain
      });

      const careerPaths = await exploreCareerPaths({
        currentSkills: skills,
        predictedCareerDomain: prediction.domain,
        skillGaps: missingSkills
      });

      const plan = await generateSkillDevelopmentPlan({
        predictedCareerDomain: prediction.domain,
        identifiedSkillGaps: missingSkills,
        currentSkills: skills
      });

      const assessment: Assessment = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        resumeText,
        skills,
        predictedDomain: prediction.domain,
        confidence: prediction.confidence,
        matchScore: prediction.matchScore,
        missingSkills,
        insight,
        careerPaths,
        plan
      };

      saveAssessment(assessment);
      router.push(`/dashboard/results/${assessment.id}`);
    } catch (err) {
      console.error(err);
      setError('Analysis failed. Please try again later.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-primary tracking-tight">New Career Analysis</h2>
        <p className="text-muted-foreground">Upload your resume or paste its content to identify your career match and skill gaps.</p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="shadow-sm border-2 border-transparent focus-within:border-primary/20 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Resume Content
              </CardTitle>
              <CardDescription>Paste your professional experience, education, and skills here.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Professional Experience: Senior Software Engineer at Tech Corp... Skills: JavaScript, React, Node.js..." 
                className="min-h-[400px] text-base leading-relaxed resize-none focus-visible:ring-primary"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
            </CardContent>
            <CardFooter className="flex justify-between border-t py-4 bg-slate-50/50">
              <span className="text-xs text-muted-foreground font-medium">
                {resumeText.length} characters entered
              </span>
              <Button 
                onClick={handleAnalysis} 
                disabled={isAnalyzing || !resumeText.trim()}
                className="px-8 font-bold shadow-lg shadow-primary/20"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    Analyze Now <Sparkles className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="shadow-sm border-dashed border-2">
            <CardHeader>
              <CardTitle className="text-lg">Quick Upload</CardTitle>
              <CardDescription>Already have your resume ready?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer relative group">
                <Upload className="h-8 w-8 text-slate-400 group-hover:text-primary mb-3" />
                <p className="text-xs font-medium text-center text-muted-foreground">Click to upload .txt file</p>
                <Input 
                  type="file" 
                  accept=".txt" 
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleFileUpload}
                />
              </div>
              <p className="text-[10px] text-center text-muted-foreground">PDF support coming soon. Please use text for now.</p>
            </CardContent>
          </Card>

          <Card className="bg-primary text-white border-none shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">What you'll get:</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                "Domain Prediction Confidence",
                "Technical Skill Gap List",
                "AI-Powered Profile Insight",
                "Curated Course Recommendations",
                "Potential Career Path Options"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-white/20 p-1 rounded-full mt-0.5">
                    <ArrowRight className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}