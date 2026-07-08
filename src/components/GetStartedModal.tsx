import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const services = [
  "Digital Marketing",
  "Performance Marketing",
  "Social Media Marketing",
  "Brand Strategy",
  "Web Development",
  "SEO",
  "Other",
];

const GetStartedModal = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const encodedMessage = encodeURIComponent(
      `Hi! I'm ${formData.name}.\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`
    );

    window.open(`https://wa.me/917093870777?text=${encodedMessage}`, "_blank");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
          data-cursor-hover
        >
          Get Started
        </button>
      </DialogTrigger>

      <DialogContent className="z-[120] w-[calc(100%-2rem)] max-w-md rounded-3xl border-white/20 bg-background/95 p-0 overflow-hidden top-[58%] max-h-[calc(100vh-7rem)] overflow-y-auto">
        <div
          className="p-6 md:p-7"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(var(--blaze-light)) 100%)",
          }}
        >
          <DialogHeader className="text-left mb-5">
            <div className="inline-flex w-fit items-center rounded-full border border-blaze-teal/20 bg-white/70 px-4 py-2 text-xs font-medium tracking-widest uppercase text-blaze-teal">
              Start Your Project
            </div>
            <DialogTitle className="text-2xl md:text-3xl font-heading font-bold text-foreground mt-3">
              Let&apos;s Grow Your Brand
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed">
              Tell us what you need in digital marketing, branding, or web development and we&apos;ll connect with you on WhatsApp.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Service</label>
              <Select
                value={formData.service}
                onValueChange={(value) => setFormData({ ...formData, service: value })}
              >
                <SelectTrigger className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-foreground focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent className="z-[130] rounded-xl border border-border bg-white shadow-xl">
                  {services.map((service) => (
                    <SelectItem
                      key={service}
                      value={service}
                      className="cursor-pointer rounded-lg py-2.5 pl-8 pr-3 text-sm focus:bg-blaze-teal/10 focus:text-foreground"
                    >
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Project Brief *</label>
              <textarea
                required
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blaze-teal/50 focus:ring-4 focus:ring-blaze-teal/10 transition-all resize-none"
                placeholder="Tell us about your requirement..."
              />
            </div>

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-medium text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
              style={{
                background: "linear-gradient(135deg, hsl(var(--blaze-teal)), hsl(var(--blaze-teal-light)))",
              }}
              data-cursor-hover
            >
              Send on WhatsApp
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GetStartedModal;
