import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Compass, ShieldCheck, Target, TrendingUp, ChevronRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-6 lg:px-12 h-20 flex items-center border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2 group" href="/">
          <div className="bg-primary p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
            <Compass className="h-6 w-6" />
          </div>
          <span className="font-headline font-bold text-2xl text-primary tracking-tight">CareerCompass AI</span>
        </Link>
        <nav className="ml-auto flex gap-6 md:gap-10">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
          <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            Dashboard
          </Link>
          <Button asChild variant="default" className="font-semibold shadow-lg shadow-primary/20">
            <Link href="/dashboard/analyze">Start Analysis</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-white to-slate-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-12 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <div className="inline-block rounded-full bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary mb-2">
                    <span className="flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> AI-Powered Career Growth</span>
                  </div>
                  <h1 className="text-4xl font-headline font-extrabold tracking-tighter sm:text-5xl xl:text-7xl/none text-primary">
                    Navigate Your Future with <span className="text-secondary">AI Precision</span>
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl lg:text-lg xl:text-xl leading-relaxed">
                    CareerCompass AI analyzes your skills, predicts the best career paths, and identifies skill gaps to help you land your dream job in tech.
                  </p>
                </div>
                <div className="flex flex-col gap-3 min-[400px]:flex-row">
                  <Button asChild size="lg" className="px-8 text-lg font-semibold shadow-xl shadow-primary/25">
                    <Link href="/dashboard/analyze">Analyze My Resume <ChevronRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="px-8 text-lg font-semibold">
                    <Link href="#features">Explore Features</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium pt-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                        <img src={`https://picsum.photos/seed/${i + 100}/32/32`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <span>Trusted by 10k+ tech professionals</span>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl aspect-[3/2]">
                  {heroImage?.imageUrl ? (
                    <Image
                      alt="Career Mentorship"
                      className="object-cover w-full h-full"
                      src={heroImage.imageUrl}
                      width={600}
                      height={400}
                      data-ai-hint="career mentorship"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                      <Compass className="h-12 w-12 text-slate-300" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-20 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">How CareerCompass Works</h2>
              <p className="text-muted-foreground text-lg max-w-[700px] mx-auto font-medium">
                Our advanced AI models process your professional experience to provide actionable insights.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Target,
                  title: "Domain Prediction",
                  description: "Identify the perfect career domain based on your existing skill set and experience patterns.",
                  color: "bg-blue-50 text-blue-600"
                },
                {
                  icon: ShieldCheck,
                  title: "Skill Gap Analysis",
                  description: "Spot exactly which technical and soft skills are missing for your target career level.",
                  color: "bg-teal-50 text-teal-600"
                },
                {
                  icon: TrendingUp,
                  title: "Growth Metrics",
                  description: "Visualize your career readiness with confidence scores and detailed match assessments.",
                  color: "bg-purple-50 text-purple-600"
                },
                {
                  icon: Sparkles,
                  title: "Smart Recommendations",
                  description: "Get curated course suggestions and learning paths to bridge gaps efficiently.",
                  color: "bg-amber-50 text-amber-600"
                }
              ].map((feature, idx) => (
                <Card key={idx} className="border-none shadow-md hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-8 space-y-4">
                    <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-slate-50 py-12">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Compass className="h-6 w-6 text-primary" />
              <span className="font-headline font-bold text-xl text-primary tracking-tight">CareerCompass AI</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 CareerCompass AI. Empowering careers with intelligence.</p>
            <div className="flex gap-6">
              <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">Terms</Link>
              <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}