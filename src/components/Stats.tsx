import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Users, Calendar } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: 120,
    suffix: "+",
    label: "Projetos Entregues",
    description: "Marcas transformadas",
  },
  {
    icon: Users,
    value: 98,
    suffix: "%",
    label: "Taxa de Satisfação",
    description: "Clientes encantados",
  },
  {
    icon: Calendar,
    value: 5,
    suffix: "+",
    label: "Anos de Experiência",
    description: "Criando marcas memoráveis",
  },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="gradient-text">
      {count}
      {suffix}
    </span>
  );
};

export const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-aurora-purple/5 to-transparent" />

      <div className="container-custom relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-aurora-cyan text-sm font-medium tracking-wider uppercase mb-4 block">
            Diferenciais
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Números que
            <span className="gradient-text"> falam</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="glass-card p-10 h-full hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-aurora-purple/20 to-aurora-cyan/20 flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-8 h-8 text-aurora-cyan" />
                </div>

                <div className="text-5xl md:text-6xl font-bold mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
                <p className="text-muted-foreground">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
