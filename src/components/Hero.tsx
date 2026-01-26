import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export const Hero = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);

  // Defer heavy animations until after initial paint
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollToPortfolio = () => {
    document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  // Static orbs when reduced motion is preferred or before load
  const shouldAnimate = !prefersReducedMotion && isLoaded;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden aurora-bg noise">
      {/* Animated gradient orbs - use CSS transforms with will-change for GPU acceleration */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {shouldAnimate ? (
          <>
            <motion.div
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-aurora-purple/20 rounded-full blur-[120px] will-change-transform"
            />
            <motion.div
              animate={{
                x: [0, -80, 0],
                y: [0, 80, 0],
                scale: [1, 1.3, 1],
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-aurora-cyan/20 rounded-full blur-[120px] will-change-transform"
            />
            <motion.div
              animate={{
                x: [0, 60, 0],
                y: [0, -60, 0],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-aurora-blue/15 rounded-full blur-[100px] will-change-transform"
            />
          </>
        ) : (
          <>
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-aurora-purple/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-aurora-cyan/20 rounded-full blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-aurora-blue/15 rounded-full blur-[100px]" />
          </>
        )}
      </div>

      <div className="container-custom relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass border border-aurora-purple/30">
            <span className="w-2 h-2 rounded-full bg-aurora-cyan animate-pulse" />
            Estúdio de Design Premiado
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-balance"
        >
          Design que transforma
          <br />
          <span className="gradient-text">marcas em experiências</span>
          <br />
          memoráveis.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Especialistas em identidade visual, branding, social media e direção de arte.
          Criamos designs que conectam sua marca ao coração do seu público.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={handleScrollToPortfolio}
            size="lg"
            className="group bg-gradient-to-r from-aurora-purple via-aurora-blue to-aurora-cyan text-white font-semibold px-8 py-6 text-lg hover:opacity-90 transition-all glow-primary"
          >
            Ver portfólio
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            asChild
            className="border-muted-foreground/30 hover:border-aurora-cyan hover:text-aurora-cyan px-8 py-6 text-lg transition-all"
          >
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 w-5 h-5" />
              Falar no WhatsApp
            </a>
          </Button>
        </motion.div>

        {/* Scroll Indicator - only animate when loaded */}
        {shouldAnimate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.button
              onClick={() => document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" })}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-sm">Scroll</span>
              <ChevronDown className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
