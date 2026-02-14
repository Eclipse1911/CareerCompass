"use client"

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Target, TrendingUp, History, Sparkles, Plus, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getHistory, Assessment } from '@/lib/store';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const [history, setHistory] = useState<Assessment[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const totalAssessments = history.length;
  const latestAssessment = history[0];
  const topDomain = history.length > 0 ? history[0].predictedDomain : 'None';

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-primary tracking-tight">Welcome back, Alex!</h2>
        <p className="text-muted-foreground">Here's an overview of your career progress and recent insights.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-primary text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-white/80">Total Analyses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{totalAssessments}</div>
            <p className="text-xs text-white/60 mt-2">+2 in the last 30 days</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Top Predicted Domain</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{topDomain}</div>
            <p className="text-xs text-muted-foreground mt-2">Based on your latest resume</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Match Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">
              {history.length > 0 ? Math.round(history.reduce((acc, curr) => acc + curr.matchScore, 0) / history.length) : 0}%
            </div>
            <p className="text-xs text-muted-foreground mt-2">Target: 85% for senior roles</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Assessments</CardTitle>
              <CardDescription>Your latest career evaluations</CardDescription>
            </div>
            <History className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-4">
            {history.length === 0 ? (
              <div className="text-center py-8">
                <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="h-6 w-6 text-slate-300" />
                </div>
                <p className="text-muted-foreground mb-4">No assessments yet</p>
                <Button asChild size="sm">
                  <Link href="/dashboard/analyze">Start Your First Analysis</Link>
                </Button>
              </div>
            ) : (
              history.slice(0, 5).map((item) => (
                <Link key={item.id} href={`/dashboard/results/${item.id}`} className="block">
                  <div className="flex items-center justify-between p-4 rounded-xl border hover:border-primary hover:bg-slate-50 transition-all group">
                    <div className="space-y-1">
                      <p className="font-bold text-primary">{item.predictedDomain}</p>
                      <p className="text-xs text-muted-foreground">{new Date(item.date).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-bold text-secondary">{item.matchScore}% Match</p>
                        <p className="text-[10px] text-muted-foreground">Score</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        {/* Quick Tips / AI Insight */}
        <div className="space-y-8">
          <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-none shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-secondary" />
                Career Tip of the Day
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-slate-700 italic">
                "Specializing in Cloud-Native architectures (AWS/Azure) currently yields the highest salary growth in Web Development domains. Consider focusing on Kubernetes and Terraform."
              </p>
              <Button variant="link" className="p-0 h-auto mt-4 text-secondary font-bold">Read more expert advice &rarr;</Button>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Top Recommended Skills</CardTitle>
              <CardDescription>Based on your profile gaps</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {['Docker', 'TypeScript', 'System Design', 'CI/CD', 'GraphQL', 'Machine Learning'].map(skill => (
                <Badge key={skill} variant="secondary" className="px-3 py-1 font-medium bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-colors cursor-default">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}