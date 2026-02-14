import Link from 'next/link';
import { Compass, LayoutDashboard, FileSearch, History, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white flex flex-col fixed inset-y-0 z-10">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-1.5 rounded-lg text-white">
              <Compass className="h-5 w-5" />
            </div>
            <span className="font-headline font-bold text-xl text-primary">CareerCompass</span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-muted-foreground hover:text-primary hover:bg-slate-50">
              <LayoutDashboard className="h-5 w-5" />
              <span className="font-medium">Overview</span>
            </Button>
          </Link>
          <Link href="/dashboard/analyze">
            <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-muted-foreground hover:text-primary hover:bg-slate-50">
              <FileSearch className="h-5 w-5" />
              <span className="font-medium">New Analysis</span>
            </Button>
          </Link>
          <Link href="/dashboard/history">
            <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-muted-foreground hover:text-primary hover:bg-slate-50">
              <History className="h-5 w-5" />
              <span className="font-medium">History</span>
            </Button>
          </Link>
        </nav>

        <div className="p-4 border-t mt-auto">
          <div className="flex items-center gap-3 px-2 py-3 mb-2">
            <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
              <User className="h-5 w-5 text-slate-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-primary">Alex Professional</p>
              <p className="text-xs text-muted-foreground">Premium User</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start gap-3 h-10 text-red-500 hover:text-red-600 hover:bg-red-50">
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pl-64 overflow-y-auto">
        <header className="h-16 border-b bg-white flex items-center px-8 sticky top-0 z-10">
          <h1 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Dashboard</h1>
          <div className="ml-auto flex items-center gap-4">
             <Button variant="outline" size="sm" className="hidden sm:flex">Upgrade to Pro</Button>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}