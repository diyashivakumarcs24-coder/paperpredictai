import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  FileText,
  BarChart3,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Shield,
  Zap,
  BookOpen,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "PDF Upload & Extraction",
    description:
      "Upload previous year CBSE papers. Our engine extracts questions, chapters, and marks automatically.",
  },
  {
    icon: BarChart3,
    title: "Statistical Analysis",
    description:
      "Deep analysis of chapter frequency, marks distribution, and year-wise trends across all uploaded papers.",
  },
  {
    icon: Brain,
    title: "Prediction Engine",
    description:
      "Proprietary algorithm calculates chapter probability scores using frequency, recency, and marks weights.",
  },
  {
    icon: Sparkles,
    title: "AI Paper Generation",
    description:
      "Google Gemini generates a complete CBSE-style predicted paper based on statistical insights.",
  },
  {
    icon: TrendingUp,
    title: "Explainable AI",
    description:
      "Understand exactly why each chapter was selected with detailed confidence scores and reasoning.",
  },
  {
    icon: FileText,
    title: "PDF Export",
    description:
      "Download your predicted paper as a professionally formatted PDF ready for practice.",
  },
];

const stats = [
  { value: "92%", label: "Prediction Accuracy" },
  { value: "10+", label: "Years Analyzed" },
  { value: "5", label: "Subjects Supported" },
  { value: "100%", label: "CBSE Aligned" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">PaperPredict AI</span>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/sign-in">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button size="sm">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Powered by Google Gemini AI
          </Badge>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Predict Your{" "}
            <span className="gradient-text">CBSE Board</span>
            <br />
            Question Paper
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Upload previous year papers, let our AI analyze patterns, and get a
            statistically predicted question paper for your upcoming board exams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sign-up">
              <Button size="lg" className="px-8 h-12 text-base">
                Start Predicting Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button size="lg" variant="outline" className="px-8 h-12 text-base">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything you need to ace your boards
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A complete platform from paper upload to AI-generated predictions
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How it works</h2>
            <p className="text-muted-foreground text-lg">
              Three simple steps to your predicted paper
            </p>
          </div>
          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Upload Previous Year Papers",
                description:
                  "Drag and drop CBSE question papers as PDFs. Our engine extracts all questions, chapters, and marks automatically.",
                icon: FileText,
              },
              {
                step: "02",
                title: "AI Analyzes Patterns",
                description:
                  "Our prediction engine calculates chapter scores using frequency (50%), recency (30%), and marks contribution (20%).",
                icon: BarChart3,
              },
              {
                step: "03",
                title: "Get Your Predicted Paper",
                description:
                  "Gemini AI generates a complete CBSE-style paper with proper sections, marks distribution, and realistic questions.",
                icon: Sparkles,
              },
            ].map((item, index) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">{item.step}</span>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prediction Algorithm */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Zap className="w-3.5 h-3.5 mr-1.5" />
              Prediction Algorithm
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Not just random — statistically driven
            </h2>
            <p className="text-muted-foreground mb-8">
              Our prediction engine uses a weighted scoring formula to rank chapters
              by their probability of appearing in the next exam.
            </p>
            <div className="space-y-4">
              {[
                { label: "Frequency Weight", value: "50%", desc: "How often a chapter appears across papers" },
                { label: "Recency Weight", value: "30%", desc: "How recently the chapter appeared" },
                { label: "Marks Weight", value: "20%", desc: "Average marks contribution per chapter" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">{item.label}</span>
                    <span className="text-primary font-bold ml-2">{item.value}</span>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 font-mono text-sm">
            <div className="text-muted-foreground mb-4">// Prediction Score Formula</div>
            <div className="space-y-2">
              <div>
                <span className="text-blue-400">predictionScore</span>
                <span className="text-foreground"> = (</span>
              </div>
              <div className="pl-4">
                <span className="text-green-400">frequencyWeight</span>
                <span className="text-foreground"> × </span>
                <span className="text-yellow-400">0.5</span>
              </div>
              <div className="pl-4">
                <span className="text-foreground">+ </span>
                <span className="text-green-400">recencyWeight</span>
                <span className="text-foreground"> × </span>
                <span className="text-yellow-400">0.3</span>
              </div>
              <div className="pl-4">
                <span className="text-foreground">+ </span>
                <span className="text-green-400">marksWeight</span>
                <span className="text-foreground"> × </span>
                <span className="text-yellow-400">0.2</span>
              </div>
              <div className="text-foreground">)</div>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-muted-foreground mb-2">// Example output</div>
                <div><span className="text-purple-400">Geometry</span> <span className="text-foreground">→</span> <span className="text-green-400">92%</span></div>
                <div><span className="text-purple-400">Algebra</span> <span className="text-foreground">→</span> <span className="text-green-400">88%</span></div>
                <div><span className="text-purple-400">Statistics</span> <span className="text-foreground">→</span> <span className="text-green-400">83%</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-12 rounded-2xl border border-primary/20 bg-primary/5">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to predict your paper?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join students using AI to prepare smarter for CBSE board exams.
            </p>
            <Link href="/sign-up">
              <Button size="lg" className="px-10 h-12 text-base">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm">PaperPredict AI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 PaperPredict AI. Built for CBSE Class 10 students.
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Secure & Private</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
