import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Lightbulb, Palette, RefreshCw, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Descoberta",
    description: "Mergulhamos no seu universo, entendendo objetivos, público e concorrentes para criar uma base sólida.",
  },
  {
    icon: Lightbulb,
    title: "Estratégia",
    description: "Definimos o posicionamento, conceito criativo e diretrizes visuais que guiarão todo o projeto.",
  },
  {
    icon: Palette,
    title: "Criação",
    description: "Mãos à obra! Desenvolvemos as peças com atenção aos detalhes e foco na excelência visual.",
  },
  {
    icon: RefreshCw,
    title: "Refinamento",
    description: "Apresentamos, ouvimos seu feedback e refinamos até atingir a perfeição que você merece.",
  },
  {
    icon: CheckCircle,
    title: "Entrega",
    description: "Arquivos finalizados, manual de marca e todo suporte para você aplicar o design com confiança.",
  },
];

export const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="processo" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-aurora-purple/50 to-transparent" />
      </div>

      <div className="container-custom relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-aurora-cyan text-sm font-medium tracking-wider uppercase mb-4 block">
            Processo
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Do conceito à
            <span className="gradient-text"> realidade</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Nosso processo criativo é estruturado para garantir resultados 
            excepcionais em cada etapa.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-aurora-purple via-aurora-blue to-aurora-cyan hidden lg:block" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative lg:flex items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content Card */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                  <div className="glass-card p-8 hover:-translate-y-1 transition-transform duration-300">
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? "lg:justify-end" : ""}`}>
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aurora-purple/20 to-aurora-cyan/20 flex items-center justify-center lg:order-last">
                        <step.icon className="w-6 h-6 text-aurora-cyan" />
                      </div>
                      <h3 className="text-xl font-bold">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background border-2 border-aurora-purple items-center justify-center z-10">
                  <span className="text-sm font-bold gradient-text">{index + 1}</span>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden lg:block lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
