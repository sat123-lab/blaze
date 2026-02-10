import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Megaphone, MessageCircle, ShieldCheck, Settings, TrendingUp, ThumbsDown, Users, Zap, BarChart3, Target } from "lucide-react";
import growthHero from "@/assets/growth-hero.jpg";
import step1Img from "@/assets/growth-step1.jpg";
import step2Img from "@/assets/growth-step2.jpg";
import step3Img from "@/assets/growth-step3.jpg";
import step4Img from "@/assets/growth-step4.jpg";
import step5Img from "@/assets/growth-step5.jpg";

const problems = [
  { icon: ThumbsDown, text: "Likes and followers, but zero actual leads" },
  { icon: Users, text: "High reach numbers with no real conversions" },
  { icon: BarChart3, text: "Traffic flowing in, but no paying customers" },
  { icon: Target, text: "Ad spend increasing, ROI decreasing" },
];

const steps = [
  {
    number: "01",
    title: "Smart Advertisement",
    subtitle: "Attention That Converts",
    desc: "We create sharp, intent-driven advertisements with a single powerful CTA — \"WhatsApp Us.\" No complex funnels, no friction. Just a clear path from attention to action, designed to capture genuine interest in seconds.",
    img: step1Img,
    color: "hsl(var(--blaze-teal))",
  },
  {
    number: "02",
    title: "Direct WhatsApp Entry",
    subtitle: "Instant Human Connection",
    desc: "When someone clicks your ad, they land directly in WhatsApp — your business chat. No forms to fill, no pages to load, no drop-offs. The conversation starts immediately, building trust from the very first message.",
    img: step2Img,
    color: "hsl(var(--blaze-teal-light))",
  },
  {
    number: "03",
    title: "Verified Lead Capture",
    subtitle: "Real People, Real Intent",
    desc: "Every lead comes with a verified phone number and real name — no fake entries, no bots. You only spend time on genuine prospects who have actively shown interest in your product or service.",
    img: step3Img,
    color: "hsl(var(--blaze-gold))",
  },
  {
    number: "04",
    title: "Complete Customization",
    subtitle: "Your Brand, Your Rules",
    desc: "Everything is tailored — name, language, creatives, messaging flow. Whether you serve customers in Telugu, Hindi, or English, the entire experience adapts to your brand identity and audience preference.",
    img: step4Img,
    color: "hsl(var(--blaze-teal))",
  },
  {
    number: "05",
    title: "Revenue & Conversion",
    subtitle: "Marketing That Pays Back",
    desc: "Faster response times mean higher conversion rates. Direct WhatsApp communication builds trust instantly, leading to quicker decisions, better close rates, and marketing directly tied to measurable revenue growth.",
    img: step5Img,
    color: "hsl(var(--blaze-gold))",
  },
];

const impacts = [
  { metric: "3x", label: "Higher Quality Leads" },
  { metric: "60%", label: "Better Conversion Rate" },
  { metric: "40%", label: "Lower Cost Per Lead" },
  { metric: "100%", label: "Measurable ROI" },
];

const whyReasons = [
  { icon: MessageCircle, title: "Human-First Communication", desc: "Real conversations beat cold forms. People trust businesses they can talk to directly." },
  { icon: Zap, title: "Faster Response Cycles", desc: "WhatsApp enables instant replies. Speed is the #1 factor in converting warm leads." },
  { icon: ShieldCheck, title: "Verified & Trustworthy", desc: "Every lead is real. Verified phone numbers eliminate wasted effort on fake inquiries." },
  { icon: Settings, title: "Built for Local Business", desc: "Perfect for service businesses, real estate, healthcare, education, and local brands." },
];

const GrowthPrograms = () => {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);

  return (
    <div>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[80vh] flex items-center justify-center overflow-hidden" style={{ background: "hsl(var(--blaze-navy))" }}>
        <motion.div className="absolute inset-0 z-0" style={{ y: heroBgY }}>
          <img src={growthHero} alt="" className="w-full h-[120%] object-cover opacity-30" />
        </motion.div>
        <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(180deg, hsl(var(--blaze-navy) / 0.4) 0%, hsl(var(--blaze-navy) / 0.8) 50%, hsl(var(--blaze-navy)) 100%)" }} />

        <motion.div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center" style={{ opacity: heroOpacity }}>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-block text-xs font-medium tracking-[0.3em] uppercase px-5 py-2 rounded-full border mb-8"
            style={{ color: "hsl(var(--blaze-teal-light))", borderColor: "hsl(var(--blaze-teal) / 0.3)", background: "hsl(var(--blaze-teal) / 0.05)" }}>
            Growth Process
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[0.95] tracking-tight mb-8" style={{ color: "hsl(0 0% 100%)" }}>
            Turning Social Engagement
            <br />
            <span className="text-gradient">Into Real Revenue</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "hsl(0 0% 100% / 0.55)" }}>
            We don't chase vanity metrics. Our performance-driven growth model converts attention into verified leads and leads into paying customers — every single time.
          </motion.p>
        </motion.div>
      </section>

      {/* Problem Section */}
      <ProblemSection />

      {/* Step-by-Step Process */}
      <section className="py-24 md:py-40 px-6 md:px-12" style={{ background: "hsl(var(--blaze-navy))" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Our Growth Process" title="From Click to" highlight="Customer" subtitle="A 5-step system that turns ad spend into verified revenue." dark />
          <div className="space-y-24 md:space-y-40 mt-20">
            {steps.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why This Works */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Why It Works" title="Built for" highlight="Real Results" subtitle="Our growth model prioritizes human connection, speed, and trust over traditional marketing funnels." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {whyReasons.map((reason, i) => (
              <WhyCard key={reason.title} reason={reason} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 md:py-32 px-6 md:px-12" style={{ background: "hsl(var(--blaze-navy))" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Business Impact" title="Results That" highlight="Speak Volumes" dark />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {impacts.map((item, i) => (
              <ImpactCard key={item.label} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 md:py-48 px-6 md:px-12 relative overflow-hidden" style={{ background: "hsl(var(--blaze-navy))" }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-15" style={{ background: "hsl(var(--blaze-teal))" }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <CTAContent />
        </div>
      </section>
    </div>
  );
};

const SectionHeader = ({ label, title, highlight, subtitle, dark }: { label: string; title: string; highlight: string; subtitle?: string; dark?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center">
      <span className="text-xs font-medium tracking-[0.3em] uppercase mb-4 block" style={{ color: dark ? "hsl(var(--blaze-teal-light))" : "hsl(var(--blaze-teal))" }}>{label}</span>
      <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight" style={{ color: dark ? "hsl(0 0% 100%)" : undefined }}>
        {title} <span className="text-gradient">{highlight}</span>
      </h2>
      {subtitle && <p className="mt-6 text-base md:text-lg max-w-2xl mx-auto" style={{ color: dark ? "hsl(0 0% 100% / 0.5)" : "hsl(var(--muted-foreground))" }}>{subtitle}</p>}
    </motion.div>
  );
};

const ProblemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeader label="The Problem" title="Marketing Without" highlight="Real Results" subtitle="Most businesses face the same challenge — plenty of activity, zero accountability." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {problems.map((p, i) => (
            <motion.div key={p.text} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 * i }}
              className="p-6 rounded-2xl border border-border hover:border-destructive/30 transition-all duration-500 text-center group hover-lift">
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <p.icon className="w-5 h-5 text-destructive" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StepCard = ({ step, index }: { step: typeof steps[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 60 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? "lg:direction-rtl" : ""}`}>
      <div className={!isEven ? "lg:order-2" : ""}>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-6xl font-heading font-bold" style={{ color: step.color, opacity: 0.2 }}>{step.number}</span>
          <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${step.color}, transparent)`, opacity: 0.3 }} />
        </div>
        <h3 className="text-3xl md:text-4xl font-heading font-bold mb-2" style={{ color: "hsl(0 0% 100%)" }}>{step.title}</h3>
        <p className="text-sm font-medium mb-4" style={{ color: step.color }}>{step.subtitle}</p>
        <p className="text-base leading-relaxed" style={{ color: "hsl(0 0% 100% / 0.55)" }}>{step.desc}</p>
      </div>
      <div className={`relative rounded-2xl overflow-hidden ${!isEven ? "lg:order-1" : ""}`}>
        <img src={step.img} alt={step.title} className="w-full aspect-[4/3] object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, hsl(var(--blaze-navy) / 0.3), transparent)` }} />
      </div>
    </motion.div>
  );
};

const WhyCard = ({ reason, index }: { reason: typeof whyReasons[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 * index }}
      className="p-8 rounded-2xl border border-border hover:border-blaze-teal/30 transition-all duration-500 hover-lift group">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <reason.icon className="w-5 h-5 text-blaze-teal" />
      </div>
      <h4 className="text-lg font-heading font-bold text-foreground mb-3">{reason.title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{reason.desc}</p>
    </motion.div>
  );
};

const ImpactCard = ({ item, index }: { item: typeof impacts[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 0.1 * index }}
      className="text-center p-8 rounded-2xl border border-white/10 hover:border-blaze-teal/30 transition-all duration-500">
      <div className="text-4xl md:text-5xl font-heading font-bold mb-2 text-gradient">{item.metric}</div>
      <p className="text-sm" style={{ color: "hsl(0 0% 100% / 0.5)" }}>{item.label}</p>
    </motion.div>
  );
};

const CTAContent = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <div ref={ref}>
      <motion.h2 initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-tight mb-8" style={{ color: "hsl(0 0% 100%)" }}>
        Ready to Grow
        <br /><span className="text-gradient">With Precision?</span>
      </motion.h2>
      <motion.p initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
        className="text-base md:text-lg mb-12 max-w-xl mx-auto" style={{ color: "hsl(0 0% 100% / 0.5)" }}>
        Let us show you how our growth process can deliver verified leads and real revenue for your business.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }}>
        <Link to="/contact" className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full text-lg font-medium overflow-hidden transition-all duration-300"
          style={{ background: "linear-gradient(135deg, hsl(var(--blaze-teal)), hsl(var(--blaze-teal-light)))", color: "hsl(0 0% 100%)" }} data-cursor-hover>
          <span className="relative z-10">Start Your Growth Journey</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  );
};

export default GrowthPrograms;
