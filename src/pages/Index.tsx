import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { ChatInterface } from "@/components/ChatInterface";
import { DivineMarcos } from "@/components/DivineMarcos";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <DivineMarcos />
      <ChatInterface />
      
      <footer className="py-6 px-4 border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-muted-foreground">
            © 2024 Marcos AI • Seu assistente inteligente e divertido 🚀
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
