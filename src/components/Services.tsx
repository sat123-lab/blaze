import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Palette, Newspaper, Video, MapPin, Share2, Search, BarChart3, FileText, Mail, Globe, Calendar, Sparkles, Handshake, Radio, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

import svcBranding from "@/assets/svc-branding.jpg";
import svcPrint from "@/assets/svc-print.jpg";
import svcVideo from "@/assets/svc-video.jpg";
import svcSocial from "@/assets/svc-social.jpg";
import svcSeo from "@/assets/svc-seo.jpg";

const services = [
  {
    icon: Palette,
    title: "Branding & Brand Strategy",
    description: "Your brand is more than a logo — it's the entire perception your audience holds. We architect strategic brand identities that position you as the undeniable category leader.",
    problem: "Most brands blend in because they lack a clear strategic foundation.",
    solution: "We create comprehensive brand systems — from visual identity to messaging frameworks — that make your brand instantly recognizable and deeply memorable.",
    approach: "Research-first methodology combining market analysis, competitor mapping, and audience psychology to build brands that command premium positioning.",
    image: svcBranding,
    featured: true,
  },
  {
    icon: Newspaper,
    title: "Print Advertising",
    description: "In a world saturated with digital noise, print commands a unique authority. We design print campaigns that stop readers and drive action.",
    problem: "Print advertising often fails because it lacks visual impact and strategic messaging.",
    solution: "Our designs combine bold creative direction with precision copywriting to deliver print ads that capture attention in newspapers, magazines, and industry publications.",
    approach: "Data-informed creative strategy ensures every print placement maximizes reach and delivers measurable brand lift.",
    image: svcPrint,
    featured: true,
  },
  {
    icon: Video,
    title: "Video Advertising",
    description: "Video is the most powerful medium for storytelling. We produce cinematic brand films and ad creatives that move audiences emotionally and commercially.",
    problem: "Generic video content fails to differentiate brands in an oversaturated market.",
    solution: "From concept to post-production, we deliver broadcast-quality video content — brand films, product ads, testimonials, and social-first reels that convert viewers into customers.",
    approach: "Narrative-driven production combining cinematic techniques with performance marketing insights for videos that work both creatively and commercially.",
    image: svcVideo,
    featured: true,
  },
  {
    icon: MapPin,
    title: "Outdoor / OOH Advertising",
    description: "Dominate the physical landscape with high-impact outdoor advertising that reaches audiences at scale — hoardings, transit ads, and experiential installations.",
    problem: "Brands struggle to maintain visibility in competitive urban environments.",
    solution: "Strategic placement of visually striking outdoor campaigns across hoardings, billboards, bus shelters, and transit media that create massive brand recall.",
    approach: "Location intelligence combined with bold creative execution ensures maximum eyeball-to-impression ratio.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "We transform social media from a content calendar into a demand-generation engine. Every post, story, and reel is engineered for engagement and conversion.",
    problem: "Most brands post content without strategy, resulting in low engagement and zero business impact.",
    solution: "Full-stack social management — content strategy, visual design, community management, and analytics — across Instagram, Facebook, LinkedIn, and YouTube.",
    approach: "Platform-native content strategies backed by audience behavior data and trend analysis for sustained organic growth.",
    image: svcSocial,
    featured: true,
  },
  {
    icon: Search,
    title: "SEO",
    description: "Rank higher. Get found. Convert organic traffic into revenue. Our SEO strategies are built on technical excellence and content authority.",
    problem: "Invisible online presence means losing customers to competitors who rank higher.",
    solution: "Comprehensive SEO covering technical audits, on-page optimization, content strategy, link building, and local SEO to dominate search engine results.",
    approach: "White-hat methodologies with continuous algorithm monitoring ensure sustainable rankings that drive qualified traffic month after month.",
    image: svcSeo,
    featured: true,
  },
  {
    icon: BarChart3,
    title: "Performance Marketing",
    description: "Every rupee invested should generate measurable returns. Our performance marketing systems are built on data, optimized in real-time, and scaled for profitability.",
    problem: "Wasted ad spend from poorly targeted campaigns with no clear conversion strategy.",
    solution: "End-to-end performance marketing across Meta, Google, and programmatic — from audience segmentation to conversion optimization and retargeting funnels.",
    approach: "ROAS-focused campaign architecture with A/B testing, attribution modeling, and weekly optimization cycles.",
  },
  {
    icon: FileText,
    title: "Content Marketing",
    description: "Content that educates, entertains, and converts. We build content ecosystems that position your brand as the thought leader in your industry.",
    problem: "Random content creation without strategic alignment leads to audience fatigue and zero ROI.",
    solution: "Strategic content planning, creation, and distribution — blogs, case studies, whitepapers, infographics, and video content that drives organic traffic and builds authority.",
    approach: "Pillar-cluster content methodology aligned with buyer journey stages for maximum SEO impact and lead generation.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "The highest ROI channel in digital marketing. We design automated email systems that nurture leads, retain customers, and drive repeat purchases.",
    problem: "Low open rates and unsubscribes from generic, untargeted email blasts.",
    solution: "Segmented email campaigns with personalized content, automated drip sequences, and lifecycle marketing flows that keep your audience engaged.",
    approach: "Behavioral-triggered automation with continuous A/B testing of subject lines, content, and CTAs for optimal performance.",
  },
  {
    icon: Globe,
    title: "Web Design & Development",
    description: "Your website is your 24/7 sales machine. We build high-converting digital experiences that look stunning and perform flawlessly.",
    problem: "Slow, outdated websites that fail to convert visitors into leads or customers.",
    solution: "Custom website design and development — from landing pages to full e-commerce platforms — optimized for speed, SEO, and user experience.",
    approach: "Conversion-centered design methodology with mobile-first architecture and performance optimization for sub-3-second load times.",
  },
  {
    icon: Calendar,
    title: "Event Marketing",
    description: "Create unforgettable brand experiences through strategically designed events that generate buzz, build community, and drive business outcomes.",
    problem: "Events that lack strategic purpose and fail to deliver measurable business impact.",
    solution: "End-to-end event strategy — concept development, production management, promotion, and post-event engagement for product launches, conferences, and brand activations.",
    approach: "Integrated event marketing combining physical experiences with digital amplification for maximum reach and engagement.",
  },
  {
    icon: Sparkles,
    title: "Experiential Marketing",
    description: "Move beyond traditional advertising with immersive brand experiences that create deep emotional connections and viral shareability.",
    problem: "Audiences are desensitized to conventional advertising and crave authentic experiences.",
    solution: "Interactive installations, pop-up experiences, AR/VR activations, and sensory marketing campaigns that make your brand unforgettable.",
    approach: "Human-centered design thinking combined with cutting-edge technology for experiences that bridge the physical-digital divide.",
  },
  {
    icon: Handshake,
    title: "Sponsorships & Paid Activations",
    description: "Align your brand with the right events, influencers, and platforms to reach new audiences and build credibility through strategic partnerships.",
    problem: "Sponsorship investments that fail to generate brand awareness or measurable returns.",
    solution: "Strategic sponsorship identification, negotiation, activation planning, and performance measurement across sports, entertainment, and industry events.",
    approach: "ROI-driven sponsorship strategy with activation frameworks that maximize brand exposure and audience engagement at every touchpoint.",
  },
  {
    icon: Radio,
    title: "Media Planning",
    description: "Precision media planning that ensures your message reaches the right audience, at the right time, through the right channels — maximizing every impression.",
    problem: "Fragmented media spending across channels without strategic coordination or measurement.",
    solution: "Integrated media strategies spanning digital, print, broadcast, and outdoor — with detailed audience mapping, channel optimization, and budget allocation.",
    approach: "Data-driven media planning using audience insights, competitive analysis, and multi-touch attribution for optimal channel mix and frequency.",
  },
  {
    icon: ShoppingBag,
    title: "Media Buying",
    description: "Get the best placements at the best rates. Our media buying expertise ensures premium ad inventory at competitive prices across all channels.",
    problem: "Overpaying for media placements while missing premium inventory opportunities.",
    solution: "Negotiated media buying across television, radio, print, digital, and outdoor — leveraging industry relationships for preferred rates and premium positions.",
    approach: "Programmatic and direct buying expertise combined with real-time optimization and transparent reporting for maximum media value.",
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  if (service.featured && service.image) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-border mb-8"
      >
        <div className="relative overflow-hidden min-h-[300px] lg:min-h-[400px]">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, hsl(var(--blaze-navy) / 0.3), transparent)" }}
          />
        </div>
        <div className="p-8 md:p-12 flex flex-col justify-center bg-background">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
            style={{ background: "hsl(var(--blaze-teal) / 0.1)" }}
          >
            <service.icon className="w-5 h-5 text-blaze-teal" />
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
            {service.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            {service.description}
          </p>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-heading font-semibold text-foreground mb-1">The Problem</h4>
              <p className="text-sm text-muted-foreground">{service.problem}</p>
            </div>
            <div>
              <h4 className="text-sm font-heading font-semibold text-foreground mb-1">Our Solution</h4>
              <p className="text-sm text-muted-foreground">{service.solution}</p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.05 * (index % 3) }}
      className="group p-8 md:p-10 rounded-2xl border border-border bg-background tilt-card hover:border-blaze-teal/30 transition-all duration-500"
      data-cursor-hover
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
        style={{ background: "hsl(var(--blaze-teal) / 0.1)" }}
      >
        <service.icon className="w-5 h-5 text-blaze-teal" />
      </div>
      <h3 className="text-xl font-heading font-bold text-foreground mb-3">
        {service.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        {service.description}
      </p>
      <div className="space-y-3">
        <div>
          <h4 className="text-xs font-heading font-semibold text-foreground mb-1">The Problem</h4>
          <p className="text-xs text-muted-foreground">{service.problem}</p>
        </div>
        <div>
          <h4 className="text-xs font-heading font-semibold text-foreground mb-1">Why Us</h4>
          <p className="text-xs text-muted-foreground">{service.approach}</p>
        </div>
      </div>
      <div
        className="mt-6 w-0 h-[2px] group-hover:w-12 transition-all duration-500"
        style={{ background: "hsl(var(--blaze-teal))" }}
      />
    </motion.div>
  );
};

const Services = () => {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const featuredServices = services.filter(s => s.featured);
  const otherServices = services.filter(s => !s.featured);

  return (
    <>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
        style={{ background: "hsl(var(--blaze-navy))" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--blaze-teal) / 0.3) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10"
          style={{ background: "hsl(var(--blaze-teal))" }}
        />

        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-medium tracking-[0.3em] uppercase px-5 py-2 rounded-full border mb-8"
            style={{
              color: "hsl(var(--blaze-teal-light))",
              borderColor: "hsl(var(--blaze-teal) / 0.3)",
              background: "hsl(var(--blaze-teal) / 0.05)",
            }}
          >
            Our Services
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-[0.95] tracking-tight mb-6"
            style={{ color: "hsl(0 0% 100%)" }}
          >
            Solutions That
            <br />
            <span className="text-gradient">Drive Results</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "hsl(0 0% 100% / 0.5)" }}
          >
            From brand strategy to media buying, we deliver end-to-end marketing solutions
            that transform ambitious brands into market leaders.
          </motion.p>
        </motion.div>
      </section>

      {/* Featured Services - alternating layout */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-blaze-teal mb-4 block">
              Featured Services
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">
              Core <span className="text-gradient">Capabilities</span>
            </h2>
          </motion.div>

          {featuredServices.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Other Services - grid */}
      <section
        className="py-24 md:py-32 px-6 md:px-12 lg:px-20"
        style={{ background: "hsl(var(--blaze-light))" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-blaze-teal mb-4 block">
              Full Service Suite
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">
              More Ways We <span className="text-gradient">Help You Grow</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden"
        style={{ background: "hsl(var(--blaze-navy))" }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px] opacity-10"
          style={{ background: "hsl(var(--blaze-teal))" }}
        />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6"
            style={{ color: "hsl(0 0% 100%)" }}
          >
            Let's Build Something <span className="text-gradient">Extraordinary</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-10"
            style={{ color: "hsl(0 0% 100% / 0.5)" }}
          >
            Every great brand starts with a conversation. Tell us your vision, and we'll show you the path to market leadership.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 px-10 py-5 rounded-full text-base font-medium transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, hsl(var(--blaze-teal)), hsl(var(--blaze-teal-light)))",
                color: "hsl(0 0% 100%)",
              }}
              data-cursor-hover
            >
              Get a Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;
