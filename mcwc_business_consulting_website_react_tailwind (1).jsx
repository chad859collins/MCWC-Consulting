import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Briefcase, LineChart, Users, Building2, Shield, Rocket, Mail, Phone, CalendarClock, ArrowRight } from "lucide-react";

// MCWC 3‑color palette (edit these three to quickly rebrand)
const PALETTE = { '--mcwc-1': '#0F172A', '--mcwc-2': '#06B6D4', '--mcwc-3': '#F59E0B' } as React.CSSProperties;

// MCWC Business Consulting — Single-file landing site
// Tech: React + Tailwind + shadcn/ui + Framer Motion
// Drop this into a Next.js / Vite app and export as default page component.

const Section = ({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={`mx-auto max-w-6xl px-4 py-16 md:py-24 ${className}`}>{children}</section>
);

const Feature = ({ icon: Icon, title, text }: { icon: any; title: string; text: string }) => (
  <div className="flex gap-4">
    <div className="mt-1 rounded-xl bg-[rgba(6,182,212,0.10)] p-3 text-[var(--mcwc-2)]"><Icon className="h-5 w-5" /></div>
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
    </div>
  </div>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="rounded-2xl border bg-white p-6 text-center shadow-sm">
    <div className="text-3xl font-bold tracking-tight">{value}</div>
    <div className="mt-1 text-sm text-muted-foreground">{label}</div>
  </div>
);

const ServiceCard = ({ icon: Icon, title, points }: { icon: any; title: string; points: string[] }) => (
  <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all">
    <CardHeader className="flex flex-row items-center gap-3">
      <div className="rounded-xl bg-[rgba(6,182,212,0.10)] p-3 text-[var(--mcwc-2)]"><Icon className="h-5 w-5" /></div>
      <CardTitle className="text-xl">{title}</CardTitle>
    </CardHeader>
    <CardContent className="space-y-2">
      {points.map((p, i) => (
        <div key={i} className="flex items-start gap-2">
          <CheckCircle className="mt-1 h-4 w-4 text-[var(--mcwc-2)]" />
          <p className="text-sm text-muted-foreground">{p}</p>
        </div>
      ))}
    </CardContent>
  </Card>
);

const Testimonial = ({ quote, author, role }: { quote: string; author: string; role: string }) => (
  <Card className="rounded-2xl">
    <CardContent className="p-6">
      <p className="text-base leading-relaxed">“{quote}”</p>
      <div className="mt-4 text-sm text-muted-foreground">{author} • {role}</div>
    </CardContent>
  </Card>
);

export default function MCWC() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900" style={PALETTE}>
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--mcwc-1)] text-white font-black">MC</div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500">MCWC Business Consulting</p>
              <h1 className="text-lg font-bold leading-none">Strategy • Operations • Growth</h1>
            </div>
          </a>
          <nav className="hidden gap-6 md:flex text-sm">
            <a href="#services" className="hover:opacity-70">Services</a>
            <a href="#industries" className="hover:opacity-70">Industries</a>
            <a href="#cases" className="hover:opacity-70">Case Studies</a>
            <a href="#process" className="hover:opacity-70">Process</a>
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button className="hidden md:inline-flex bg-[var(--mcwc-2)] text-white hover:opacity-90" asChild>
              <a href="#contact">Book a Free Consultation</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <Section id="home" className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(6,182,212,0.12),transparent)]" />
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              Unlock profitable growth with <span className="text-[var(--mcwc-2)]">MCWC</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We help founders and operators turn complexity into clarity. From go-to-market and pricing to process design and analytics, MCWC Business Consulting delivers results you can measure.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button size="lg" className="bg-[var(--mcwc-2)] text-white hover:opacity-90" asChild>
                <a href="#contact" className="inline-flex items-center">Schedule a Call <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button size="lg" variant="outline" className="border-[var(--mcwc-3)] text-[var(--mcwc-3)] hover:bg-[var(--mcwc-3)] hover:text-white" asChild>
                <a href="#services">Explore Services</a>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="overflow-hidden rounded-3xl border shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1400&auto=format&fit=crop"
                alt="Consulting team collaborating"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight">Services</h2>
          <p className="mt-3 text-slate-600">Engagements tailored to your stage and goals—modular, data-driven, and outcome-focused.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <ServiceCard
            icon={LineChart}
            title="Go-To-Market & Growth"
            points={["ICP definition & segmentation","Messaging & positioning","Pricing & packaging","Channel strategy & enablement"]}
          />
          <ServiceCard
            icon={Briefcase}
            title="Operations Excellence"
            points={["Process mapping & SOPs","Org design & OKRs","Vendor & cost optimization","RevOps & dashboards"]}
          />
          <ServiceCard
            icon={Shield}
            title="Risk & Change Management"
            points={["Risk assessment & mitigation","Compliance playbooks","Change mgmt & training","Business continuity"]}
          />
        </div>
      </Section>

      {/* Industries */}
      <Section id="industries" className="bg-white rounded-3xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight">Industries</h2>
          <p className="mt-3 text-slate-600">We partner with leaders across B2B and consumer markets.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          <Feature icon={Building2} title="SMB & Local" text="Playbooks for efficiency and responsible scaling." />
          <Feature icon={Users} title="Services & Agencies" text="Pipeline health, utilization, margins, delivery ops." />
          <Feature icon={Rocket} title="Startups" text="From zero-to-one to repeatable growth and Series milestones." />
          <Feature icon={Briefcase} title="E‑commerce" text="SKU economics, logistics, CX, LTV/CAC discipline." />
        </div>
      </Section>

      {/* Case Studies */}
      <Section id="cases">
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1538688423619-a81d3f23454b?q=80&w=1200&auto=format&fit=crop" alt="Case study 1" className="h-40 w-full object-cover" />
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold">Services Agency Margin Lift</h3>
              <p className="mt-2 text-sm text-muted-foreground">Rebuilt pricing & utilization model. 24% margin expansion in 90 days.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1557853197-aefb550b6fdc?q=80&w=1200&auto=format&fit=crop" alt="Case study 2" className="h-40 w-full object-cover" />
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold">DTC Ops Cost Reduction</h3>
              <p className="mt-2 text-sm text-muted-foreground">Vendor consolidation & logistics redesign cut COGS by 31%.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop" alt="Case study 3" className="h-40 w-full object-cover" />
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold">SaaS RevOps Overhaul</h3>
              <p className="mt-2 text-sm text-muted-foreground">Unified CRM, defined ICP, +47% SQLs QoQ with cleaner funnel.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Process */}
      <Section id="process" className="bg-white rounded-3xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight">Our Process</h2>
          <p className="mt-3 text-slate-600">A pragmatic framework that meets you where you are.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          <div className="rounded-2xl border bg-white p-6">
            <div className="text-xs font-semibold text-[var(--mcwc-3)]">01 • Discover</div>
            <div className="mt-2 text-lg font-semibold">Audit & Diagnose</div>
            <p className="mt-2 text-sm text-muted-foreground">Stakeholder interviews, data pulls, and baseline assessment.</p>
          </div>
          <div className="rounded-2xl border bg-white p-6">
            <div className="text-xs font-semibold text-[var(--mcwc-3)]">02 • Design</div>
            <div className="mt-2 text-lg font-semibold">Strategy & Roadmap</div>
            <p className="mt-2 text-sm text-muted-foreground">Prioritized initiatives with KPIs, owners, and timelines.</p>
          </div>
          <div className="rounded-2xl border bg-white p-6">
            <div className="text-xs font-semibold text-[var(--mcwc-3)]">03 • Deliver</div>
            <div className="mt-2 text-lg font-semibold">Execute & Enable</div>
            <p className="mt-2 text-sm text-muted-foreground">Hands-on implementation with enablement and training.</p>
          </div>
          <div className="rounded-2xl border bg-white p-6">
            <div className="text-xs font-semibold text-[var(--mcwc-3)]">04 • Optimize</div>
            <div className="mt-2 text-lg font-semibold">Measure & Improve</div>
            <p className="mt-2 text-sm text-muted-foreground">Dashboards, retros, and ongoing iteration for durable results.</p>
          </div>
        </div>
      </Section>

      {/* About */}
      <Section id="about">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black tracking-tight">About MCWC</h2>
            <p className="mt-3 text-slate-600">MCWC Business Consulting brings enterprise rigor to founder-led companies. We combine strategy, operations, and analytical depth to deliver momentum and measurable outcomes.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Feature icon={Shield} title="Trusted Partner" text="Transparent communication, clear scopes, no fluff." />
              <Feature icon={CalendarClock} title="Time-Boxed Sprints" text="2–6 week sprints that drive visible progress." />
              <Feature icon={Users} title="Hands-On" text="We work alongside your team to implement, not just advise." />
              <Feature icon={LineChart} title="KPI Focused" text="Every initiative mapped to a measurable business outcome." />
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border shadow-sm">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop" alt="About MCWC" className="h-full w-full object-cover" />
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="bg-white rounded-3xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight">Let’s talk about your goals</h2>
          <p className="mt-3 text-slate-600">Fill out the form and we’ll follow up to schedule a discovery call.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <Input placeholder="Your full name" />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="you@company.com" />
            </div>
            <div>
              <label className="text-sm font-medium">Company</label>
              <Input placeholder="Company name" />
            </div>
            <div>
              <label className="text-sm font-medium">How can we help?</label>
              <Textarea placeholder="Tell us about your goals, challenges, and timeline" rows={6} />
            </div>
            <Button className="w-full bg-[var(--mcwc-2)] text-white hover:opacity-90">Submit Inquiry</Button>
            <p className="text-xs text-muted-foreground">By submitting, you agree to be contacted about your request.</p>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border p-6">
              <div className="flex items-center gap-3 text-slate-700"><Mail className="h-5 w-5 text-[var(--mcwc-2)]" /><span>hello@mcwcconsulting.com</span></div>
              <div className="mt-3 flex items-center gap-3 text-slate-700"><Phone className="h-5 w-5 text-[var(--mcwc-2)]" /><span>(555) 555‑0123</span></div>
              <div className="mt-3 text-sm text-muted-foreground">Prefer a calendar link? We can add Calendly here.</div>
              <Button variant="outline" className="mt-4 w-full border-[var(--mcwc-3)] text-[var(--mcwc-3)] hover:bg-[var(--mcwc-3)] hover:text-white" asChild>
                <a href="#">Book via Calendly</a>
              </Button>
            </div>
            <div className="rounded-2xl border p-6">
              <h3 className="text-lg font-semibold">Free resources</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                <li>OKR starter kit (Excel + Notion)</li>
                <li>Pricing strategy worksheet</li>
                <li>Discovery questions for GTM alignment</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <Section className="py-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--mcwc-1)] text-white font-black">MC</div>
              <p className="mt-3 text-sm text-muted-foreground">MCWC Business Consulting helps founders and operators unlock durable, profitable growth.</p>
            </div>
            <div>
              <div className="text-sm font-semibold">Company</div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#cases">Case Studies</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold">Resources</div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#">Insights (blog)</a></li>
                <li><a href="#">Templates</a></li>
                <li><a href="#">Newsletter</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold">Get in touch</div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-[var(--mcwc-2)]" />hello@mcwcconsulting.com</li>
                <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-[var(--mcwc-2)]" />(555) 555‑0123</li>
              </ul>
              <Button className="mt-4 bg-[var(--mcwc-2)] text-white hover:opacity-90" asChild>
                <a href="#contact">Book a Free Consultation</a>
              </Button>
            </div>
          </div>
          <div className="mt-10 border-t pt-6 text-xs text-muted-foreground">© {new Date().getFullYear()} MCWC Business Consulting. All rights reserved.</div>
        </Section>
      </footer>
    </div>
  );
}
