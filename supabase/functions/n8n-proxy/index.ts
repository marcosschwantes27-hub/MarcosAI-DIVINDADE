import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();
    
    console.log("Recebendo mensagem:", message);

    // Faz o proxy para o n8n
    const response = await fetch("https://marcos2323.app.n8n.cloud/webhook-test/MarcosAI", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    console.log("Status do n8n:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Erro do n8n:", errorText);
      throw new Error(`Erro do n8n: ${response.status}`);
    }

    const data = await response.json();
    console.log("Resposta do n8n:", data);

    // Tenta diferentes formatos de resposta do n8n
    const aiResponse = data.output || data.response || data.text || data.message || 
                      (typeof data === 'string' ? data : null);

    if (!aiResponse) {
      console.error("Formato de resposta desconhecido:", data);
      throw new Error("Formato de resposta inválido");
    }

    return new Response(JSON.stringify({ response: aiResponse }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error("Erro no proxy:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Erro desconhecido" 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
