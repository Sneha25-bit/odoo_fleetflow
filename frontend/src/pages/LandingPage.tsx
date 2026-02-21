import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Truck, Shield, BarChart3, Users, Route, ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  { icon: Truck, title: 'Vehicle Lifecycle', desc: 'Track every asset from deployment to retirement with automated status enforcement.' },
  { icon: Route, title: 'Smart Dispatch', desc: 'Rule-based trip creation that prevents invalid assignments before they happen.' },
  { icon: Shield, title: 'Compliance Engine', desc: 'License expiry detection, service alerts, and driver safety monitoring in real-time.' },
  { icon: BarChart3, title: 'Fleet Analytics', desc: 'Utilization rates, cost breakdowns, and ROI dashboards for data-driven decisions.' },
  { icon: Users, title: 'Role-Based Access', desc: 'Dispatchers, managers, safety officers, and finance — each sees exactly what they need.' },
  { icon: CheckCircle2, title: 'Maintenance Sync', desc: 'Scheduling maintenance auto-blocks vehicles from dispatch until cleared.' },
];

const stats = [
  { value: '99.7%', label: 'Uptime SLA' },
  { value: '40%', label: 'Faster Dispatch' },
  { value: '2.3M+', label: 'Trips Managed' },
  { value: '12K+', label: 'Vehicles Tracked' },
];

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/favicon.png"
              alt="FleetFlow Logo"
              className="w-9 h-9 object-contain"
            />
            <span className="text-xl font-bold tracking-tight">FleetFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#stats" className="hover:text-foreground transition-colors">Results</a>
            <a href="#cta" className="hover:text-foreground transition-colors">Get Started</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/login?tab=register"
              className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-6">
        {/* Gradient orbs - Pulsing and Animated */}
        <div className="absolute top-20 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[140px] pointer-events-none animate-pulse duration-[10s]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[120px] pointer-events-none animate-pulse duration-[12s]" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-8 border border-primary/20">
            <Zap className="w-3.5 h-3.5" />
            Rule-Based Fleet Intelligence
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Dispatch smarter.
            <br />
            <span className="text-gradient">
              Move faster.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            FleetFlow enforces business rules at the UI level — preventing invalid dispatches, tracking vehicle lifecycles, and keeping your fleet compliant in real time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login?tab=register"
              className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-premium text-primary-foreground font-semibold text-base hover:opacity-90 transition-all shadow-lg shadow-primary/25 hover:scale-[1.02]"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-3.5 rounded-xl border border-border text-foreground font-semibold text-base hover:bg-muted transition-all hover:scale-[1.02]"
            >
              View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 px-6 border-y border-border bg-muted/30">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-foreground">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
              Built for operational teams
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Every feature enforces your business rules — not just displays data.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gradient-premium group-hover:text-white transition-all">
                  <f.icon className="w-5 h-5 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 md:p-16 rounded-[2.5rem] bg-gradient-premium relative overflow-hidden shadow-2xl shadow-primary/20">
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/10 blur-[90px] pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
                Ready to take control?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
                Join thousands of logistics teams who dispatch smarter with FleetFlow.
              </p>
              <Link
                to="/login?tab=register"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-white text-primary font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl hover:scale-105"
              >
                Create Free Account
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img
              src="/favicon.png"
              alt="FleetFlow Logo"
              className="w-8 h-8 object-contain"
            />
            <span className="font-bold text-sm">FleetFlow</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 FleetFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
