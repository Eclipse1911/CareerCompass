"use client"

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  BookOpen, 
  ExternalLink, 
  ArrowLeft,
  Share2,
  Sparkles,
  MapPin
} from 'lucide-react';
import { getAssessmentById, Assessment } from '@/lib/store';
import { COURSE_MAPPINGS } from '@/lib/career-data';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';

export default function ResultPage() {
  const { id } = useParams();
  const router = useRouter();
  const [data, setData] = useState<Assessment | null>(null);

  useEffect(() => {
    const assessment = getAssessmentById(id as string);
    if (!assessment) {
      router.push('/dashboard/history');
      return;
    }
    setData(assessment);
  }, [id, router]);

  if (!data) return null;

  const chartData = [
    { name: 'Your Match', value: data.matchScore, fill: 'hsl(var(--primary))' },
    { name: 'Gap', value: 100 - data.matchScore, fill: 'hsl(var(--muted))' }
  ];

  const skillImportanceData = data.skills.map(skill => ({
    name: skill,
    score: Math.floor(Math.random() * 40) + 60 // Mock relevance score
  })).slice(0, 8);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()} className="rounded-full">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold text-primary tracking-tight">Analysis Results</h2>
            <p className="text-muted-foreground">Generated on {new Date(data.date).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 className="h-4 w-4" /> Share
          </Button>
          <Button size="sm" className="gap-2 bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20">
            Download Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Score Card */}
        <Card className="lg:col-span-1 shadow-sm border-none bg-slate-50 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Target className="h-32 w-32" />
          </div>
          <CardHeader>
            <CardTitle className="text-xl">Career Match</CardTitle>
            <CardDescription>Domain: {data.predictedDomain}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div className="relative w-48 h-48 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-primary">{data.matchScore}%</span>
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Score</span>
              </div>
            </div>
            <div className="text-center space-y-2">
              <Badge variant="secondary" className="px-4 py-1 text-sm bg-secondary/10 text-secondary">
                Prediction Confidence: {data.confidence}%
              </Badge>
              <p className="text-sm text-muted-foreground max-w-[200px] mx-auto pt-4 leading-relaxed">
                You have a strong alignment with <span className="font-bold text-primary">{data.predictedDomain}</span> roles.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* AI Explanation Card */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-secondary" />
              AI Resume Insights
            </CardTitle>
            <CardDescription>Personalized feedback based on your professional text.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 italic text-slate-700 leading-relaxed">
              "{data.insight?.explanation || "No automated insight available for this record."}"
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-bold text-primary flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                  Key Strengths
                </h4>
                <div className="flex flex-wrap gap-2">
                  {data.skills.map(skill => (
                    <Badge key={skill} variant="outline" className="border-secondary/30 text-secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-primary flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-500" />
                  Skill Gaps
                </h4>
                <div className="flex flex-wrap gap-2">
                  {data.missingSkills.length > 0 ? (
                    data.missingSkills.map(skill => (
                      <Badge key={skill} variant="outline" className="border-red-200 text-red-600 bg-red-50">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">No critical gaps identified!</span>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Career Paths */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Potential Career Paths
            </CardTitle>
            <CardDescription>Tailored paths based on your current trajectory.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {data.careerPaths?.careerPaths?.map((path: any, i: number) => (
              <div key={i} className="p-5 border rounded-xl hover:shadow-md transition-shadow bg-white space-y-3">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg text-primary">{path.title}</h4>
                  <Badge variant="secondary" className="bg-primary/5 text-primary border-none">Next Level</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{path.overview}</p>
                <div className="pt-2">
                   <p className="text-xs font-bold text-slate-400 uppercase mb-2">Growth Focus:</p>
                   <p className="text-sm text-slate-700">{path.growthOpportunities}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Development Plan */}
        <Card className="shadow-sm border-none bg-slate-900 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-secondary" />
              Skill Development Plan
            </CardTitle>
            <CardDescription className="text-slate-400">Roadmap to bridge your identified gaps.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {data.plan?.developmentPlan?.slice(0, 3).map((item: any, i: number) => (
              <div key={i} className="space-y-3 pb-4 border-b border-white/10 last:border-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-secondary text-lg">{item.skillName}</h4>
                </div>
                <p className="text-xs text-slate-300 italic">{item.importanceExplanation}</p>
                <div className="space-y-2 pt-2">
                  {item.recommendedResources?.map((res: any, j: number) => (
                    <div key={j} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-secondary uppercase">{res.resourceType}</span>
                        <span className="text-sm text-slate-100">{res.suggestion}</span>
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-500 group-hover:text-white" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {data.missingSkills.length === 0 && (
              <div className="text-center py-12 text-slate-400">
                Your skills are perfectly aligned for this domain. Focus on expanding into advanced specializations.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Visual Analytics */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Skill Match Deep Dive</CardTitle>
          <CardDescription>Relevance score of identified skills in your profile.</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={skillImportanceData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'transparent' }} 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={40}>
                {skillImportanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--secondary))'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}