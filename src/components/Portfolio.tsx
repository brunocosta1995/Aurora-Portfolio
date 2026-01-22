import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["Todos", "Branding", "Social", "Editorial", "Motion"];

const projects = [
  {
    id: 1,
    title: "Café Nebula",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=600&q=80",
    objective: "Criar uma identidade visual acolhedora e moderna para uma cafeteria artesanal.",
    solution: "Desenvolvemos uma marca com tons terrosos e elementos celestiais, refletindo a experiência única do café.",
    result: "Aumento de 45% no reconhecimento de marca e abertura de 3 novas unidades em 6 meses.",
    tags: ["Identidade Visual", "Packaging", "Sinalização"],
  },
  {
    id: 2,
    title: "Orion Tech",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80",
    objective: "Posicionar uma startup de tecnologia como líder inovadora no mercado B2B.",
    solution: "Criamos um sistema visual futurista com gradientes dinâmicos e tipografia marcante.",
    result: "Captação de investimento Série A de R$15 milhões após rebrand completo.",
    tags: ["Rebrand", "UI/UX", "Apresentações"],
  },
  {
    id: 3,
    title: "Luna Cosmetics",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
    objective: "Lançar linha premium de cosméticos com identidade sofisticada e sustentável.",
    solution: "Design editorial minimalista com foco em ingredientes naturais e embalagens eco-friendly.",
    result: "Vendas 200% acima da meta no primeiro trimestre de lançamento.",
    tags: ["Embalagens", "Catálogo", "Branding"],
  },
  {
    id: 4,
    title: "Vega Fitness",
    category: "Social",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
    objective: "Aumentar engajamento e conversões nas redes sociais de academia premium.",
    solution: "Estratégia visual energética com gradientes vibrantes e tipografia bold.",
    result: "Crescimento de 380% em seguidores e 150% em leads qualificados.",
    tags: ["Instagram", "Stories", "Reels"],
  },
  {
    id: 5,
    title: "Astral Records",
    category: "Motion",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
    objective: "Criar identidade dinâmica para gravadora de música eletrônica.",
    solution: "Animações psicodélicas e sistema visual modular para múltiplos artistas.",
    result: "Vídeos de lançamento com mais de 2 milhões de visualizações combinadas.",
    tags: ["Motion Graphics", "Visualizers", "Branding"],
  },
  {
    id: 6,
    title: "Verde Gourmet",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&q=80",
    objective: "Reposicionar restaurante tradicional para público jovem e consciente.",
    solution: "Nova identidade fresca combinando tradição culinária com estética contemporânea.",
    result: "Aumento de 65% no ticket médio e renovação completa da clientela.",
    tags: ["Menu Design", "Identidade", "Sinalização"],
  },
  {
    id: 7,
    title: "Pulse Magazine",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80",
    objective: "Redesenhar revista digital de lifestyle para geração Z.",
    solution: "Layout ousado com tipografia experimental e uso intensivo de cores vibrantes.",
    result: "Tempo médio de leitura aumentou 4x após o redesign.",
    tags: ["Editorial", "Digital", "Tipografia"],
  },
  {
    id: 8,
    title: "Solaris Energy",
    category: "Motion",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80",
    objective: "Comunicar inovação e sustentabilidade em vídeo institucional.",
    solution: "Animação 3D premium mostrando tecnologia solar de forma acessível e impactante.",
    result: "Vídeo usado em feira internacional, gerando parcerias em 5 países.",
    tags: ["3D Animation", "Institucional", "Motion"],
  },
  {
    id: 9,
    title: "Nova Wellness",
    category: "Social",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    objective: "Construir presença digital para clínica de bem-estar holístico.",
    solution: "Visual sereno com paleta pastel e conteúdo educativo sobre saúde mental.",
    result: "Comunidade engajada de 50k seguidores em 4 meses.",
    tags: ["Instagram", "Pinterest", "Stories"],
  },
  {
    id: 10,
    title: "Cosmos Games",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&q=80",
    objective: "Criar identidade memorável para estúdio indie de games.",
    solution: "Marca neon-retro com elementos pixelados e sistema de avatares customizáveis.",
    result: "Primeiro jogo atingiu 100k downloads na primeira semana.",
    tags: ["Game Art", "Branding", "UI"],
  },
  {
    id: 11,
    title: "Bloom Floricultura",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80",
    objective: "Catálogo premium para floricultura de alto padrão.",
    solution: "Fotografia editorial com layouts orgânicos inspirados em arranjos florais.",
    result: "Catálogo usado como referência em curso de design editorial.",
    tags: ["Catálogo", "Fotografia", "Print"],
  },
  {
    id: 12,
    title: "Rhythm Festival",
    category: "Motion",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80",
    objective: "Campanha visual completa para festival de música.",
    solution: "Sistema visual imersivo com teasers animados e filtros de AR.",
    result: "Ingressos esgotados em 48 horas, recorde do evento.",
    tags: ["Campanha", "Motion", "AR"],
  },
];

export const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProjects = activeCategory === "Todos"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-aurora-cyan text-sm font-medium tracking-wider uppercase mb-4 block">
            Portfólio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Projetos que
            <span className="gradient-text"> inspiram</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-10">
            Cada projeto é uma história única. Explore nosso trabalho e veja como 
            transformamos visões em realidade visual.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={`transition-all ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-aurora-purple to-aurora-cyan text-white border-0"
                    : "border-muted-foreground/30 hover:border-aurora-cyan hover:text-aurora-cyan"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden glass-card">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-aurora-cyan text-sm font-medium mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-full bg-aurora-purple/20 text-aurora-purple"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 md:h-80 object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-aurora-purple/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-aurora-cyan font-medium">
                    {selectedProject.category}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-aurora-purple/20 text-aurora-purple"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-3xl font-bold mb-6">{selectedProject.title}</h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-aurora-cyan">Objetivo</h4>
                    <p className="text-muted-foreground">{selectedProject.objective}</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-aurora-cyan">Solução</h4>
                    <p className="text-muted-foreground">{selectedProject.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-aurora-cyan">Resultado</h4>
                    <p className="text-muted-foreground">{selectedProject.result}</p>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <Button className="bg-gradient-to-r from-aurora-purple to-aurora-cyan text-white">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ver projeto completo
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedProject(null)}>
                    Fechar
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
