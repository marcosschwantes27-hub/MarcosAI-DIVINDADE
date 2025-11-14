import { Button } from "@/components/ui/button";
import { Sparkles, MessageSquare, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import heroImage from "@/assets/marcos-ai-hero.jpg";

export const Hero = () => {
  const scrollToChat = () => {
    document.getElementById("chat")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="gradient-hero min-h-[70vh] flex items-center justify-center px-4 py-12 relative">
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-block animate-pulse-glow">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Seu Assistente de IA</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Olá! Eu sou o{" "}
              <span className="text-gradient">Marcos AI</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
              Seu assistente inteligente e divertido para responder perguntas, resolver problemas e tornar seu dia mais produtivo! 🚀
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="hero" 
                size="xl"
                onClick={scrollToChat}
                className="group"
              >
                <MessageSquare className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Começar a Conversar
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                className="hover-lift"
              >
                <Zap className="h-5 w-5" />
                Ver Recursos
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-muted-foreground">Respostas Rápidas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span className="text-muted-foreground">Sempre Disponível</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-highlight animate-pulse" />
                <span className="text-muted-foreground">Super Inteligente</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 gradient-fun opacity-20 blur-3xl animate-pulse-glow" />
            <img 
              src={heroImage} 
              alt="Marcos AI - Assistente Inteligente"
              className="relative rounded-2xl shadow-glow hover-lift w-full animate-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
