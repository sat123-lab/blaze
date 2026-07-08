import { motion, useInView } from "framer-motion";

import { useRef, useState } from "react";



// Import all client logos

const logoModules = import.meta.glob("/src/clientlogo/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const clientLogos = Object.entries(logoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);



const HomeClients = () => {

  const ref = useRef(null);

  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [isPaused, setIsPaused] = useState(false);

  const animationDurationSeconds = Math.max(clientLogos.length * 1.2, 30);
  const animationDuration = `${animationDurationSeconds}s`;



  return (

    <section className="py-20 overflow-hidden" ref={ref}>

      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <motion.div

          initial={{ opacity: 0, y: 30 }}

          animate={isInView ? { opacity: 1, y: 0 } : {}}

          transition={{ duration: 0.8 }}

          className="text-center mb-16"

        >

          <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal mb-4 block">

            Our Clients

          </span>

          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">

            Trusted By <span className="text-gradient">Leading Brands</span>

          </h2>

        </motion.div>



        {/* Horizontal Line */}

        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-12"></div>

        {/* Horizontal Scrolling Logos */}

        <div className="relative overflow-hidden">

          <div 

            className="inline-flex w-max animate-marquee" 

            style={{ 

              animationDuration,

              animationPlayState: isPaused ? "paused" : "running"

            }}

            onMouseEnter={() => setIsPaused(true)}

            onMouseLeave={() => setIsPaused(false)}

          >

            {[...clientLogos, ...clientLogos].map((logo, i) => (

              <div

                key={`home-logo-${i}`}

                className="flex-shrink-0 mx-4 px-4 py-3 rounded-xl border border-border bg-background flex items-center justify-center w-48 h-32 transition-all duration-300 grayscale hover:grayscale-0 hover:scale-105 hover:shadow-lg"

                data-cursor-hover

              >

                <img

                  src={logo}

                  alt={`Client Logo ${i + 1}`}

                  className="max-w-full max-h-full object-contain"

                />

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>

  );

};



export default HomeClients;

