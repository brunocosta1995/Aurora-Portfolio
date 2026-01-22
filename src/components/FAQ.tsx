import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Qual é o prazo médio de entrega dos projetos?",
    answer: "O prazo varia conforme a complexidade do projeto. Uma identidade visual completa leva em média 3 a 4 semanas. Projetos menores, como peças para redes sociais, podem ser entregues em poucos dias. Sempre definimos prazos claros no briefing inicial.",
  },
  {
    question: "Como funciona o processo de briefing?",
    answer: "Após o primeiro contato, agendamos uma reunião de imersão para entender seu negócio, objetivos e expectativas. Utilizamos um questionário estruturado e referências visuais para garantir que capturamos a essência da sua marca.",
  },
  {
    question: "Vocês oferecem suporte após a entrega?",
    answer: "Sim! Todos os projetos incluem 30 dias de suporte gratuito após a entrega. Também oferecemos pacotes de manutenção mensal para marcas que precisam de atualizações constantes.",
  },
  {
    question: "Qual é o investimento para uma identidade visual?",
    answer: "O investimento varia conforme o escopo do projeto. Trabalhamos com pacotes a partir de R$3.500 para identidades visuais básicas até projetos completos de branding. Entre em contato para um orçamento personalizado.",
  },
  {
    question: "Vocês trabalham com clientes de outros estados/países?",
    answer: "Com certeza! Atendemos clientes de todo o Brasil e já desenvolvemos projetos para empresas na Europa e Estados Unidos. Nossas reuniões são feitas por videoconferência e todo o processo é 100% online.",
  },
  {
    question: "Quantas revisões estão incluídas no projeto?",
    answer: "Cada etapa do projeto inclui até 3 rodadas de revisão. Apresentamos conceitos bem desenvolvidos desde o início, o que geralmente resulta em aprovações rápidas e poucos ajustes necessários.",
  },
  {
    question: "Vocês criam apenas logos ou oferecem branding completo?",
    answer: "Oferecemos desde criação de logos até branding estratégico completo, que inclui posicionamento de marca, identidade visual, manual de aplicação, papelaria, presença digital e muito mais.",
  },
  {
    question: "Como é feito o pagamento?",
    answer: "Trabalhamos com entrada de 50% para início do projeto e 50% na entrega final. Para projetos maiores, podemos dividir em mais parcelas. Aceitamos PIX, transferência bancária e cartão de crédito em até 12x.",
  },
];

export const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-aurora-cyan text-sm font-medium tracking-wider uppercase mb-4 block">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Perguntas
            <span className="gradient-text"> frequentes</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Tire suas dúvidas sobre nossos serviços e processos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-card px-6 border-0 overflow-hidden data-[state=open]:ring-1 data-[state=open]:ring-aurora-purple/50 transition-all"
              >
                <AccordionTrigger className="text-left py-6 hover:no-underline hover:text-aurora-cyan transition-colors [&[data-state=open]]:text-aurora-cyan">
                  <span className="font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
