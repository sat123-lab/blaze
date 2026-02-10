import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Palette, Target, Eye, Layers, BookOpen, RefreshCw, Globe, Rocket, Building2, User, Factory, Award, TrendingUp, Heart, BarChart3, CheckCircle } from "lucide-react";
import brandingHero from "@/assets/branding-hero.jpg";
import brandingStrategy from "@/assets/branding-strategy.jpg";
import brandingProcess from "@/assets/branding-process.jpg";

const brandingServices = [
  { icon: Target, title: "Brand Strategy", desc: "Define your market position, audience, and competitive edge with a data-driven strategy framework.", problem: "No clear direction or differentiation" },
  { icon: Layers, title: "Brand Positioning", desc: "Carve out a distinct space in your market that makes you the obvious choice for your ideal customer.", problem: "Getting lost among competitors" },
  { icon: Palette, title: "Logo Design", desc: "Iconic marks that capture your essence — memorable, scalable, and timeless across every application.", problem: "Forgettable or outdated visual identity" },
  { icon: Eye, title: "Visual Identity System", desc: "Complete design language including colors, typography, imagery style, and graphic elements.", problem: "Inconsistent brand presentation" },
  { icon: BookOpen, title: "Brand Guidelines", desc: "Comprehensive documentation ensuring your brand looks and sounds perfect, every single time.", problem: "Brand inconsistency across touchpoints" },
  { icon: RefreshCw, title: "Rebranding & Refresh", desc: "Strategic evolution of your existing brand to match your growth without losing built equity.", problem: "Outgrown current brand identity" },
  { icon: Globe, title: "Digital Brand Presence", desc: "Unified brand experience across websites, social media, apps, and all digital platforms.", problem: "Disconnected online brand experience" },
];

const processSteps = [
  { number: "01", title: "Brand Discovery", desc: "Deep dive into your business DNA — understanding your goals, audience, market landscape, and competitive positioning.", icon: Eye },
  { number: "02", title: "Strategy & Positioning", desc: "Crafting your unique brand voice, value proposition, and market position that sets you apart from every competitor.", icon: Target },
  { number: "03", title: "Visual Identity Creation", desc: "Designing your complete visual language — logo, colors, typography, and design system that embodies your brand.", icon: Palette },
  { number: "04", title: "Brand Application", desc: "Bringing your brand to life across digital, print, marketing collateral, and every customer touchpoint.", icon: Layers },
  { number: "05", title: "Consistency & Growth", desc: "Comprehensive brand guidelines and ongoing support ensuring your brand maintains clarity as you scale.", icon: Rocket },
];

const audiences = [
  { icon: Rocket, label: "Startups", desc: "Build identity from day one" },
  { icon: TrendingUp, label: "Growing Businesses", desc: "Scale with brand clarity" },
  { icon: Building2, label: "Enterprises", desc: "Refresh and reposition" },
  { icon: User, label: "Personal Brands", desc: "Stand out authentically" },
  { icon: Factory, label: "B2B & Industrial", desc: "Professional brand authority" },
];

const outcomes = [
  { metric: "Strong Identity", desc: "A brand that's instantly recognizable and deeply memorable" },
  { metric: "Customer Trust", desc: "Professional presentation that builds confidence and loyalty" },
  { metric: "Higher Engagement", desc: "Cohesive branding that attracts and retains attention" },
  { metric: "Market Position", desc: "Clear differentiation that commands premium positioning" },
];

const Process = () => {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);

  return (
    <div>
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[80vh] flex items-center justify-center overflow-hidden" style={{ background: "hsl(var(--blaze-navy))" }}>
        <motion.div className="absolute inset-0 z-0" style={{ y: heroBgY }}>
          <img src={brandingHero} alt="" className="w-full h-[120%] object-cover opacity-25" />
        </motion.div>
        <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(180deg, hsl(var(--blaze-navy) / 0.5) 0%, hsl(var(--blaze-navy) / 0.85) 50%, hsl(var(--blaze-navy)) 100%)" }} />

        <motion.div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center" style={{ opacity: heroOpacity }}>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-block text-xs font-medium tracking-[0.3em] uppercase px-5 py-2 rounded-full border mb-8"
            style={{ color: "hsl(var(--blaze-teal-light))", borderColor: "hsl(var(--blaze-teal) / 0.3)", background: "hsl(var(--blaze-teal) / 0.05)" }}>
            Branding Excellence
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[0.95] tracking-tight mb-8" style={{ color: "hsl(0 0% 100%)" }}>
            Your Brand Is Your
            <br /><span className="text-gradient">Most Powerful Asset</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "hsl(0 0% 100% / 0.55)" }}>
            We don't just design logos. We architect complete brand ecosystems that build trust, command attention, and drive long-term business growth.
          </motion.p>
        </motion.div>
      </section>

      {/* What is Branding */}
      <WhatIsBranding />

      {/* Why Branding Matters */}
      <WhyBrandingMatters />

      {/* Branding Services */}
      <section className="py-24 md:py-40 px-6 md:px-12" style={{ background: "hsl(var(--blaze-navy))" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHead label="Our Services" title="Comprehensive Branding" highlight="Solutions" dark />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {brandingServices.map((svc, i) => (
              <ServiceCard key={svc.title} svc={svc} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Branding Process */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <SectionHead label="Our Process" title="From Discovery to" highlight="Dominance" />
          <div className="grid lg:grid-cols-2 gap-16 items-center mt-16">
            <div className="space-y-8">
              {processSteps.map((step, i) => (
                <ProcessStep key={step.number} step={step} index={i} />
              ))}
            </div>
            <div className="relative rounded-2xl overflow-hidden hidden lg:block">
              <img src={brandingProcess} alt="Branding process" className="w-full object-cover rounded-2xl" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(var(--blaze-navy) / 0.15), hsl(var(--blaze-teal) / 0.08))" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 md:py-32 px-6 md:px-12" style={{ background: "hsl(var(--blaze-navy))" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHead label="Who We Serve" title="Branding for Every" highlight="Stage" dark />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-16">
            {audiences.map((a, i) => (
              <AudienceCard key={a.label} audience={a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Outcomes */}
      <section className="py-24 md:py-32 px-6 md:px-12" style={{ background: "hsl(var(--blaze-navy))" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHead label="Brand Impact" title="The Outcomes" highlight="We Deliver" dark />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {outcomes.map((o, i) => (
              <OutcomeCard key={o.metric} outcome={o} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 md:py-48 px-6 md:px-12 relative overflow-hidden" style={{ background: "hsl(var(--blaze-navy))" }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-15" style={{ background: "hsl(var(--blaze-teal))" }} />
        <BrandingCTA />
      </section>
    </div>
  );
};

const SectionHead = ({ label, title, highlight, dark }: { label: string; title: string; highlight: string; dark?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center">
      <span className="text-xs font-medium tracking-[0.3em] uppercase mb-4 block" style={{ color: dark ? "hsl(var(--blaze-teal-light))" : "hsl(var(--blaze-teal))" }}>{label}</span>
      <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight" style={{ color: dark ? "hsl(0 0% 100%)" : undefined }}>
        {title} <span className="text-gradient">{highlight}</span>
      </h2>
    </motion.div>
  );
};

const WhatIsBranding = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={containerRef} className="section-padding bg-background overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-blaze-teal mb-6 block">Beyond The Logo</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-8">
            Branding Is How The
            <br /><span className="text-gradient">World Sees You</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-6">
            A brand is not just a logo or a color palette. It's the complete perception people have of your business — how they feel, what they remember, and why they choose you over everyone else.
          </p>
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
            Strong branding builds instant trust, creates recognition, and gives your business the authority to lead its market. It's the foundation every successful company is built on.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1, delay: 0.2 }} className="relative">
          <div className="rounded-2xl overflow-hidden aspect-square">
            <motion.img src={brandingStrategy} alt="Brand strategy workspace" className="w-full h-full object-cover" style={{ y: imgY }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(var(--blaze-navy) / 0.15), hsl(var(--blaze-teal) / 0.08))" }} />
          </div>
          <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 -z-10" style={{ borderColor: "hsl(var(--blaze-teal) / 0.15)" }} />
        </motion.div>
      </div>
    </section>
  );
};

const WhyBrandingMatters = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const benefits = [
    { icon: Heart, title: "Trust & Credibility", desc: "Professional branding signals reliability. Customers buy from brands they trust." },
    { icon: Eye, title: "Brand Recall", desc: "Consistent identity makes you memorable. When they need you, they think of you first." },
    { icon: Award, title: "Competitive Edge", desc: "Strong brands stand out in crowded markets. Differentiation drives preference." },
    { icon: TrendingUp, title: "Pricing Power", desc: "Premium perception allows premium pricing. Great brands command higher value." },
    { icon: BarChart3, title: "Long-Term Growth", desc: "Brand equity compounds over time. Every touchpoint builds your market position." },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12" style={{ background: "hsl(var(--blaze-navy))" }}>
      <div className="max-w-7xl mx-auto">
        <SectionHead label="Why It Matters" title="Branding Drives" highlight="Business Growth" dark />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-16">
          {benefits.map((b, i) => (
            <motion.div key={b.title} ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 * i }}
              className="p-6 rounded-2xl border border-white/10 hover:border-blaze-teal/30 transition-all duration-500 text-center">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "hsl(var(--blaze-teal) / 0.1)" }}>
                <b.icon className="w-5 h-5" style={{ color: "hsl(var(--blaze-teal-light))" }} />
              </div>
              <h4 className="text-sm font-heading font-bold mb-2" style={{ color: "hsl(0 0% 100%)" }}>{b.title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: "hsl(0 0% 100% / 0.45)" }}>{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ svc, index }: { svc: typeof brandingServices[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.08 * index }}
      className="group p-8 rounded-2xl border border-white/10 hover:border-blaze-teal/30 transition-all duration-500 tilt-card" style={{ background: "hsl(var(--blaze-navy))" }}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform" style={{ background: "hsl(var(--blaze-teal) / 0.1)" }}>
        <svc.icon className="w-5 h-5" style={{ color: "hsl(var(--blaze-teal-light))" }} />
      </div>
      <h3 className="text-xl font-heading font-bold mb-3" style={{ color: "hsl(0 0% 100%)" }}>{svc.title}</h3>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "hsl(0 0% 100% / 0.55)" }}>{svc.desc}</p>
      <p className="text-xs" style={{ color: "hsl(var(--blaze-teal-light))" }}>
        <span className="font-medium">Solves:</span> {svc.problem}
      </p>
    </motion.div>
  );
};

const ProcessStep = ({ step, index }: { step: typeof processSteps[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 * index }}
      className="flex gap-6 group">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          <step.icon className="w-5 h-5 text-blaze-teal" />
        </div>
        {index < processSteps.length - 1 && <div className="w-px flex-1 mt-3 bg-border" />}
      </div>
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-medium text-blaze-teal">{step.number}</span>
          <h4 className="text-lg font-heading font-bold text-foreground">{step.title}</h4>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
};

const AudienceCard = ({ audience, index }: { audience: typeof audiences[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 * index }}
      className="text-center p-6 rounded-2xl border border-white/10 hover:border-blaze-teal/30 transition-all duration-500">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "hsl(var(--blaze-teal) / 0.1)" }}>
        <audience.icon className="w-5 h-5" style={{ color: "hsl(var(--blaze-teal-light))" }} />
      </div>
      <h4 className="text-sm font-heading font-bold mb-1" style={{ color: "hsl(0 0% 100%)" }}>{audience.label}</h4>
      <p className="text-xs" style={{ color: "hsl(0 0% 100% / 0.45)" }}>{audience.desc}</p>
    </motion.div>
  );
};

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reasons = [
    { title: "Strategy-First", desc: "Every design decision is backed by research and market understanding." },
    { title: "Custom Crafted", desc: "No templates, no shortcuts. Every brand identity is built from scratch." },
    { title: "Business-Focused", desc: "Our branding drives real business outcomes, not just visual appeal." },
    { title: "Long-Term Thinking", desc: "We build brands meant to last decades, not just look good today." },
    { title: "Cross-Industry", desc: "Experience across healthcare, real estate, entertainment, education, and more." },
  ];

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHead label="Why Us" title="The Blaze" highlight="Difference" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-16">
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 * i }}
              className="p-6 rounded-2xl border border-border hover:border-blaze-teal/30 transition-all duration-500 hover-lift">
              <CheckCircle className="w-5 h-5 text-blaze-teal mb-4" />
              <h4 className="text-sm font-heading font-bold text-foreground mb-2">{r.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OutcomeCard = ({ outcome, index }: { outcome: typeof outcomes[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 0.1 * index }}
      className="p-8 rounded-2xl border border-white/10 text-center hover:border-blaze-teal/30 transition-all duration-500">
      <h3 className="text-lg font-heading font-bold mb-3 text-gradient">{outcome.metric}</h3>
      <p className="text-sm" style={{ color: "hsl(0 0% 100% / 0.5)" }}>{outcome.desc}</p>
    </motion.div>
  );
};

const BrandingCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <div ref={ref} className="max-w-4xl mx-auto text-center relative z-10">
      <motion.h2 initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-tight mb-8" style={{ color: "hsl(0 0% 100%)" }}>
        Ready to Build a Brand
        <br /><span className="text-gradient">That Lasts Forever?</span>
      </motion.h2>
      <motion.p initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
        className="text-base md:text-lg mb-12 max-w-xl mx-auto" style={{ color: "hsl(0 0% 100% / 0.5)" }}>
        Let's craft a brand identity that builds trust, commands attention, and drives long-term business growth.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }}>
        <Link to="/contact" className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full text-lg font-medium overflow-hidden transition-all duration-300"
          style={{ background: "linear-gradient(135deg, hsl(var(--blaze-teal)), hsl(var(--blaze-teal-light)))", color: "hsl(0 0% 100%)" }} data-cursor-hover>
          <span className="relative z-10">Start Your Branding Journey</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  );
};

export default Process;
