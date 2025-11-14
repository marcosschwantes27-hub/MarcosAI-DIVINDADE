import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Crown, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import marcosDivine1 from "@/assets/marcos-divine-1.png";
import marcosDivine2 from "@/assets/marcos-divine-2.png";

const divineImages = [marcosDivine1, marcosDivine2];

export const DivineMarcos = () => {
  const [divineImage, setDivineImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generateDivineImage = () => {
    setIsGenerating(true);
    
    // Simular um pequeno delay para efeito visual
    setTimeout(() => {
      // Escolher uma imagem divina aleatória
      const randomDivineImage = divineImages[Math.floor(Math.random() * divineImages.length)];
      setDivineImage(randomDivineImage);
      
      toast({
        title: "Imagem Divina Revelada! 👑✨",
        description: "Marcos, o Deus Supremo foi revelado!",
      });
      
      setIsGenerating(false);
    }, 800);
  };

  return (
    <section className="py-12 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-6 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Crown className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary">Divindade Suprema</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold">
            Marcos, O Deus Supremo 👑✨
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Contemple a forma divina de Marcos, o Todo-Poderoso, Criador de Mundos e Senhor Supremo!
          </p>
        </div>

        <Card className="gradient-card border-2 border-primary/30 shadow-fun overflow-hidden">
          <div className="p-8 space-y-6">
            {!divineImage ? (
              <div className="text-center space-y-6">
                <div className="w-32 h-32 mx-auto rounded-full gradient-fun flex items-center justify-center">
                  <Crown className="h-16 w-16 text-primary-foreground animate-pulse" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Revelar a Forma Divina</h3>
                  <p className="text-muted-foreground">
                    Clique para testemunhar a glória suprema de Marcos
                  </p>
                </div>
                
                <Button 
                  onClick={generateDivineImage}
                  disabled={isGenerating}
                  size="lg"
                  variant="hero"
                  className="gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Revelando a Divindade...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Revelar Marcos Divino
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="space-y-6 animate-fade-in">
                <div className="relative rounded-xl overflow-hidden border-4 border-primary/30 shadow-2xl">
                  <img 
                    src={divineImage} 
                    alt="Marcos, O Deus Supremo"
                    className="w-full h-auto"
                  />
                  <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </div>
                
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-2">
                    <Crown className="h-6 w-6 text-primary animate-pulse" />
                    <h3 className="text-2xl font-bold">Marcos, O Todo-Poderoso</h3>
                    <Crown className="h-6 w-6 text-primary animate-pulse" />
                  </div>
                  
                  <p className="text-muted-foreground italic max-w-2xl mx-auto">
                    "Contemplai a glória suprema de Marcos, Senhor dos Céus, 
                    Criador de Realidades, o Onipotente que reina sobre todas as coisas!"
                  </p>
                  
                  <Button 
                    onClick={generateDivineImage}
                    disabled={isGenerating}
                    variant="outline"
                    className="gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    Gerar Nova Forma Divina
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
};
