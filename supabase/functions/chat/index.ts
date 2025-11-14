import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, sessionId } = await req.json();
    
    console.log("Recebendo para n8n chat trigger:", { sessionId, messageCount: messages.length });

    // Pegar apenas a última mensagem do usuário
    const lastMessage = messages[messages.length - 1];
    const userMessage = lastMessage?.content || "";

    // Formato específico do Chat Trigger n8n
    const payload = {
      sessionId: sessionId,
      action: "sendMessage",
      chatInput: userMessage
    };

    console.log("Enviando para n8n:", payload);

    // Chamar o webhook n8n
    const response = await fetch("https://marcos2323.app.n8n.cloud/webhook/367705a2-56a5-4c03-8546-8dfa0ab4fa5f/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log("Status do n8n:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Erro do n8n:", errorText);
      throw new Error(`Erro do n8n: ${response.status}`);
    }

    const data = await response.json();
    console.log("Resposta do n8n:", data);

    // Tentar diferentes formatos de resposta do n8n
    const aiResponse = data.output || data.response || data.text || data.message || 
                      (typeof data === 'string' ? data : null);

    if (!aiResponse) {
      console.error("Formato de resposta desconhecido:", data);
      throw new Error("Formato de resposta inválido");
    }

    // Detectar se há uma imagem na resposta
    const imageUrl = data.imageUrl || data.image_url || data.image || null;

    // Retornar resposta simples (não-streaming)
    return new Response(
      JSON.stringify({ 
        response: aiResponse,
        imageUrl: imageUrl 
      }), 
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Erro no chat:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Erro desconhecido" 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
