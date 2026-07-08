import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encodedMessage = encodeURIComponent(
      `Hi! I'm ${formData.name}.\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`
    );
    window.open(
      `https://wa.me/917093870777?text=${encodedMessage}`,
      "_blank"
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(var(--blaze-light)) 100%)" }}
      ref={ref}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, hsl(var(--blaze-teal) / 0.12), transparent 30%), radial-gradient(circle at 85% 15%, hsl(var(--blaze-navy) / 0.10), transparent 28%)",
        }}
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center rounded-full border border-blaze-teal/20 bg-white/70 px-5 py-2 text-xs font-medium tracking-widest uppercase text-blaze-teal mb-6 backdrop-blur-sm">
            Ready to Grow Faster?
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4">
            Build a Brand That
            <span className="text-gradient"> Performs Online</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We are a digital marketing and web development company focused on conversion-first websites,
            sharp brand communication, and campaigns that turn attention into real business growth.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Social Media Marketing", "Web Development", "Brand Strategy", "Performance Campaigns"].map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full text-sm font-medium border border-border bg-white/80 text-foreground shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-2 space-y-8"
          >
            <div className="rounded-3xl border border-white/50 bg-white/70 backdrop-blur-xl p-8 shadow-[0_20px_80px_hsl(var(--blaze-navy)/0.10)]">
              <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
                Let&apos;s Talk Growth
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Need a stronger online presence, better lead generation, or a modern website that converts?
                Share your goal and we&apos;ll help you map the right next move.
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:info@blazeagency.in"
                  className="flex items-start gap-4 group rounded-2xl border border-border/70 bg-background/80 p-4 hover:border-blaze-teal/30 hover:shadow-md transition-all"
                  data-cursor-hover
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blaze-teal" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium group-hover:text-blaze-teal transition-colors">info@blazeagency.in</p>
                  </div>
                </a>
                <a
                  href="tel:+917093870777"
                  className="flex items-start gap-4 group rounded-2xl border border-border/70 bg-background/80 p-4 hover:border-blaze-teal/30 hover:shadow-md transition-all"
                  data-cursor-hover
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-blaze-teal" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
                    <p className="text-foreground font-medium group-hover:text-blaze-teal transition-colors">+91 7093870777</p>
                  </div>
                </a>
                <div className="flex items-start gap-4 rounded-2xl border border-border/70 bg-background/80 p-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-blaze-teal" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Office</p>
                    <p className="text-foreground font-medium">207, Lakshmi Nilayam, Rd No - 8, Filmnagar, Hyderabad - 500096</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg, hsl(var(--blaze-navy)), hsl(var(--blaze-teal)))" }}>
                <p className="text-xs uppercase tracking-[0.25em] text-white/60 mb-2">Why Blaze</p>
                <p className="text-sm leading-relaxed text-white/90">
                  Strategy, creative, ads, and development under one roof, so your brand looks sharper and grows faster.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-3"
          >
            <div className="rounded-3xl border border-white/50 bg-white/80 backdrop-blur-xl p-6 md:p-8 shadow-[0_20px_80px_hsl(var(--blaze-navy)/0.12)]">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.25em] text-blaze-teal mb-2">Start Your Project</p>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">Tell us what you want to build</h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Name *</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Email *</label>
                  <input
                    type="email"
                    required
                    maxLength={255}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Phone</label>
                  <input
                    type="tel"
                    maxLength={15}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Service</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Performance Marketing">Performance Marketing</option>
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="Brand Strategy">Brand Strategy</option>
                    <option value="Creative Content">Creative Content</option>
                    <option value="Web Development">Web Development</option>
                    <option value="SEO">SEO</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Message *</label>
                <textarea
                  required
                  maxLength={1000}
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all resize-none"
                  placeholder="Tell us about your brand, website, campaign goal, or lead generation requirement..."
                />
              </div>
              <button
                type="submit"
                className="group px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2 transition-all w-full sm:w-auto justify-center shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--blaze-teal)), hsl(var(--blaze-teal-light)))",
                  color: "hsl(0 0% 100%)",
                }}
                data-cursor-hover
              >
                {submitted ? "Message Sent!" : "Send Message"}
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
