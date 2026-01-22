import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Mariana Costa",
    role: "CEO",
    company: "Café Nebula",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5,
    text: "A Aurora Studio transformou completamente nossa marca. O trabalho deles vai muito além do visual - eles realmente entenderam a essência do nosso negócio e traduziram isso em uma identidade incrível.",
  },
  {
    id: 2,
    name: "Ricardo Almeida",
    role: "CMO",
    company: "Orion Tech",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5,
    text: "Profissionalismo e criatividade em cada detalhe. Nosso rebrand foi um sucesso absoluto e contribuiu diretamente para nossa rodada de investimento. Recomendo demais!",
  },
  {
    id: 3,
    name: "Juliana Ferreira",
    role: "Fundadora",
    company: "Luna Cosmetics",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5,
    text: "Trabalhar com a Aurora foi uma experiência transformadora. Eles não só criaram nossas embalagens, mas construíram toda uma narrativa visual que nossos clientes amam.",
  },
  {
    id: 4,
    name: "Fernando Silva",
    role: "Diretor de Marketing",
    company: "Vega Fitness",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
    text: "Os resultados nas nossas redes sociais foram impressionantes. A equipe é extremamente talentosa e sempre entrega acima das expectativas. Parceria que vale cada centavo.",
  },
  {
    id: 5,
    name: "Ana Beatriz Lima",
    role: "Head de Produto",
    company: "Cosmos Games",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
    rating: 5,
    text: "Criativos, pontuais e incrivelmente detalhistas. Nossa identidade de marca ficou exatamente como imaginávamos - na verdade, melhor. A Aurora entende de verdade o que fazem.",
  },
  {
    id: 6,
    name: "Pedro Henrique",
    role: "Fundador",
    company: "Astral Records",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
    text: "Os motion graphics que eles criaram para nossos artistas são de outro nível. Cada animação conta uma história única. Já indicamos para várias outras gravadoras.",
  },
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="depoimentos" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-aurora-purple/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-aurora-cyan/10 rounded-full blur-[120px]" />

      <div className="container-custom relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-aurora-cyan text-sm font-medium tracking-wider uppercase mb-4 block">
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            O que nossos clientes
            <span className="gradient-text"> dizem</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A satisfação dos nossos clientes é nossa maior recompensa. 
            Veja o que eles têm a dizer.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="glass-card p-8 md:p-12 relative overflow-hidden min-h-[320px]">
            {/* Quote icon */}
            <Quote className="absolute top-6 right-6 w-12 h-12 text-aurora-purple/20" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-aurora-cyan text-aurora-cyan" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg md:text-xl leading-relaxed mb-8 text-foreground/90">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-aurora-purple/50"
                  />
                  <div>
                    <h4 className="font-semibold text-lg">{testimonials[currentIndex].name}</h4>
                    <p className="text-muted-foreground">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-aurora-purple/20 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    setCurrentIndex(i);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentIndex
                      ? "w-8 bg-gradient-to-r from-aurora-purple to-aurora-cyan"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-aurora-purple/20 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
