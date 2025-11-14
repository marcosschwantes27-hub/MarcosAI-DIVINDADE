import { Brain, MessageCircle, Zap, Heart, Sparkles, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "Super Inteligente",
    description: "Processa informações complexas e te dá respostas claras e úteis",
    color: "text-primary",
  },
  {
    icon: MessageCircle,
    title: "Conversação Natural",
    description: "Converso como um amigo! Sem respostas robóticas chatas",
    color: "text-secondary",
  },
  {
    icon: Zap,
    title: "Respostas Rápidas",
    description: "Não faço você esperar! Respondo na velocidade da luz ⚡",
    color: "text-accent",
  },
  {
    icon: Heart,
    title: "Sempre Prestativo",
    description: "Estou aqui 24/7 pra te ajudar com o que precisar",
    color: "text-destructive",
  },
  {
    icon: Sparkles,
    title: "Criativo & Divertido",
    description: "Adoro criar ideias novas e tornar tudo mais interessante!",
    color: "text-highlight",
  },
  {
    icon: Rocket,
    title: "Sempre Aprendendo",
    description: "Fico mais esperto a cada conversa e atualização",
    color: "text-primary-glow",
  },
];

export const Features = () => {
  return (
    <section className="py-12 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            O que eu posso fazer por você?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Sou seu parceiro ideal para resolver desafios, responder dúvidas e deixar tudo mais divertido!
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="gradient-card p-6 hover-lift border-2 border-border/50 group"
              >
                <div className={`inline-flex p-3 rounded-xl bg-primary/5 mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
