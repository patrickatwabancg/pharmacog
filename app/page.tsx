import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Beaker,
  Shield,
  Zap,
  Users,
  BarChart3,
  ArrowRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Beaker className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">
              PharmacoG
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="#features"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="#solutions"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Solutions
            </Link>
            <Link
              href="#about"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-border bg-card px-4 py-1.5">
              <span className="mr-2 h-2 w-2 rounded-full bg-primary" />
              <span className="text-sm text-muted-foreground">
                Enterprise Pharmacogenomics Platform
              </span>
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Precision Medicine Through{" "}
              <span className="text-primary">Genomic Intelligence</span>
            </h1>
            <p className="mb-8 text-pretty text-lg text-muted-foreground sm:text-xl">
              Transform patient outcomes with our advanced pharmacogenomics
              platform. Analyze genetic variants, optimize drug selection, and
              deliver personalized treatment recommendations at scale.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/auth/sign-up">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">
              Enterprise-Grade Capabilities
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Built for pharmaceutical companies, clinical research
              organizations, and healthcare institutions.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Beaker className="h-6 w-6" />}
              title="Genomic Analysis"
              description="Comprehensive analysis of genetic variants with clinical relevance scoring and drug interaction predictions."
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="HIPAA Compliant"
              description="Enterprise security with end-to-end encryption, audit trails, and compliance with healthcare regulations."
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title="Real-time Processing"
              description="Process thousands of genetic samples simultaneously with our high-performance computing infrastructure."
            />
            <FeatureCard
              icon={<Users className="h-6 w-6" />}
              title="Team Collaboration"
              description="Multi-user project management with role-based access control and shared workspaces."
            />
            <FeatureCard
              icon={<BarChart3 className="h-6 w-6" />}
              title="Advanced Analytics"
              description="Interactive dashboards and reports with population-level insights and trend analysis."
            />
            <FeatureCard
              icon={<ArrowRight className="h-6 w-6" />}
              title="API Integration"
              description="RESTful APIs for seamless integration with existing laboratory and clinical systems."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-2xl bg-card">
            <div className="relative px-8 py-16 sm:px-16">
              <div className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-gradient-to-l from-primary/10 to-transparent" />
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mb-4 text-3xl font-bold text-foreground">
                  Ready to Transform Your Practice?
                </h2>
                <p className="mb-8 text-muted-foreground">
                  Join leading pharmaceutical companies and healthcare
                  institutions using PharmacoG to deliver precision medicine.
                </p>
                <Button size="lg" asChild>
                  <Link href="/auth/sign-up">
                    Get Started Today
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Beaker className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold text-foreground">
                PharmacoG
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              2024 PharmacoG. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
