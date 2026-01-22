import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Clock, Instagram, Linkedin, Dribbble, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Dribbble, href: "#", label: "Dribbble" },
  { icon: Mail, href: "mailto:contato@aurorastudio.com", label: "Email" },
];

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Por favor, preencha todos os campos.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success("Mensagem enviada com sucesso! Retornaremos em breve.");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contato" className="section-padding relative">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-aurora-purple/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-aurora-cyan/10 rounded-full blur-[150px]" />

      <div className="container-custom relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-aurora-cyan text-sm font-medium tracking-wider uppercase mb-4 block">
            Contato
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Vamos criar algo
            <span className="gradient-text"> incrível</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Conte-nos sobre seu projeto e descubra como podemos transformar 
            sua visão em realidade visual.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Nome
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-secondary/50 border-border focus:border-aurora-purple focus:ring-aurora-purple/20"
                  maxLength={100}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-secondary/50 border-border focus:border-aurora-purple focus:ring-aurora-purple/20"
                  maxLength={255}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Mensagem
                </label>
                <Textarea
                  id="message"
                  placeholder="Conte-nos sobre seu projeto..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-secondary/50 border-border focus:border-aurora-purple focus:ring-aurora-purple/20 resize-none"
                  maxLength={1000}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-aurora-purple via-aurora-blue to-aurora-cyan text-white font-semibold py-6 hover:opacity-90 transition-opacity glow-primary"
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar mensagem
                    <Send className="ml-2 w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Response time card */}
            <div className="glass-card p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aurora-purple/20 to-aurora-cyan/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-aurora-cyan" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Resposta Rápida</h3>
                  <p className="text-muted-foreground">Retornamos em até 24 horas</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Valorizamos seu tempo. Nossa equipe está pronta para analisar seu projeto 
                e enviar uma proposta personalizada o mais rápido possível.
              </p>
            </div>

            {/* Social links */}
            <div className="glass-card p-8">
              <h3 className="font-semibold text-lg mb-6">Conecte-se conosco</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center hover:bg-aurora-purple/20 hover:text-aurora-cyan transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="glass-card p-8 bg-gradient-to-br from-aurora-purple/10 to-aurora-cyan/10">
              <h3 className="font-semibold text-lg mb-2">Prefere uma conversa direta?</h3>
              <p className="text-muted-foreground mb-4">
                Agende uma call de 30 minutos sem compromisso.
              </p>
              <Button
                variant="outline"
                className="border-aurora-cyan text-aurora-cyan hover:bg-aurora-cyan/10"
                asChild
              >
                <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                  Agendar conversa
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
