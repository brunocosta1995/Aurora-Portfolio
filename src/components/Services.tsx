import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Palette, 
  Sparkles, 
  Instagram, 
  Play, 
  Package, 
  Presentation 
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Identidade Visual",
    description: "Criamos identidades visuais únicas que comunicam a essência da sua marca com impacto.",
  },
  {
    icon: Sparkles,
    title: "Branding & Rebrand",
    description: "Estratégias completas de marca para posicionar você no mercado com autenticidade.",
  },
  {
    icon: Instagram,
    title: "Social Media Design",
    description: "Conteúdo visual estratégico para redes sociais que engaja e converte.",
  },
  {
    icon: Play,
    title: "Motion Design",
    description: "Animações e vídeos que dão vida à sua marca e capturam a atenção do público.",
  },
  {
    icon: Package,
    title: "Embalagens",
    description: "Design de embalagens que destacam seu produto nas prateleiras e criam desejo.",
  },
  {
    icon: Presentation,
    title: "Apresentações",
    description: "Slides profissionais que transformam dados em histórias visuais memoráveis.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicos" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-aurora-cyan text-sm font-medium tracking-wider uppercase mb-4 block">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Soluções criativas para
            <br />
            <span className="gradient-text">cada desafio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Do conceito à execução, oferecemos serviços completos de design para 
            elevar sua marca ao próximo nível.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative"
            >
              <div className="glass-card p-8 h-full transition-all duration-500 hover:border-aurora-purple/50 hover:-translate-y-2 overflow-hidden">
                {/* Gradient glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-aurora-purple/10 via-transparent to-aurora-cyan/10" />
                </div>

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-aurora-purple/20 to-aurora-cyan/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <service.icon className="w-7 h-7 text-aurora-cyan" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-aurora-cyan transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Border gradient animation */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none gradient-border" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
