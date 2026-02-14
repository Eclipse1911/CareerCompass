"use client"

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  History, 
  Search, 
  ArrowRight, 
  Trash2, 
  FileText,
  Calendar,
  Filter
} from 'lucide-react';
import Link from 'next/link';
import { getHistory, Assessment } from '@/lib/store';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default function HistoryPage() {
  const [history, setHistory] = useState<Assessment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const filteredHistory = history.filter(item => 
    item.predictedDomain.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Assessment History</h2>
          <p className="text-muted-foreground">Manage and review your past career analysis reports.</p>
        </div>
        <Button asChild className="shadow-lg shadow-primary/20">
          <Link href="/dashboard/analyze">New Analysis</Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by domain or skill..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredHistory.length === 0 ? (
          <Card className="border-dashed py-20">
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-slate-50 p-4 rounded-full">
                <History className="h-8 w-8 text-slate-300" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg">No assessments found</h3>
                <p className="text-muted-foreground">Try adjusting your search or start a new analysis.</p>
              </div>
              <Button asChild variant="outline">
                <Link href="/dashboard/analyze">Start Analysis</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredHistory.map((item) => (
            <Card key={item.id} className="group hover:border-primary transition-all duration-300 shadow-sm overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-48 bg-slate-50 flex flex-col items-center justify-center p-6 border-b md:border-b-0 md:border-r space-y-2">
                  <div className="text-4xl font-bold text-primary">{item.matchScore}%</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Match Score</div>
                </div>
                <div className="flex-1 p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary">{item.predictedDomain}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(item.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-500 hover:bg-red-50">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button asChild className="gap-2">
                        <Link href={`/dashboard/results/${item.id}`}>
                          View Report <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.slice(0, 5).map(skill => (
                      <Badge key={skill} variant="secondary" className="bg-slate-100 text-slate-600 font-medium">
                        {skill}
                      </Badge>
                    ))}
                    {item.skills.length > 5 && (
                      <span className="text-xs text-muted-foreground font-medium pt-1">+{item.skills.length - 5} more</span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}